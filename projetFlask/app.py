from flask import Flask, render_template, redirect, url_for, flash, request, session,send_file,make_response 
from functools import wraps
from flask import abort
from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from forms import RegistreForm, LoginForm,UpdateRoleForm, RoleForm,prestaForm,UpdateUserForm,DeleteuserForm, clientForm, UpdateClientForm, DeleteClientForm, UpdateprestaForm, DeleteprestaForm, FacturePrestaForm, FactureForm, DeletefactureForm,UpdateEtatFactureForm,ChangeStateForm,UserForm
from flask_wtf.csrf import CSRFProtect
from num2words import num2words
from weasyprint import HTML
from flask_login import LoginManager, login_user, logout_user, login_required, current_user
from werkzeug.security import generate_password_hash
from flask_migrate import Migrate



app = Flask(__name__)
app.config['SECRET_KEY'] = 'your_secret_key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///mabase.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)
csrf = CSRFProtect(app)
login_manager = LoginManager(app)
migrate = Migrate(app, db)


class Role(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)

    @staticmethod
    def insert_roles():
        roles = ['admin', 'agent_facturation']
        for role in roles:
            if not Role.query.filter_by(name=role).first():
                new_role = Role(name=role)
                db.session.add(new_role)
        db.session.commit()

    def __repr__(self):
        return f"Role('{self.name}')"

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    id_user = db.Column(db.String(10), unique=True, nullable=False)
    nom = db.Column(db.String(100), nullable=False)
    prenom = db.Column(db.String(100), nullable=False)
    mdp = db.Column(db.String(100), nullable=False)
    role_id = db.Column(db.Integer, db.ForeignKey('role.id', ondelete='SET NULL'), nullable=False)

    role = db.relationship('Role', backref=db.backref('users', lazy=True))

    def is_authenticated(self):
        return True  # Assuming all users are authenticated

    def is_active(self):
        return True  # Assuming all users are active

    def get_id(self):
        return str(self.id)  # Return a string of the user's ID
    
    @staticmethod
    def insert_admin():
        admin_role = Role.query.filter_by(name='admin').first()
        if not admin_role:
            admin_role = Role(name='admin')
            db.session.add(admin_role)
            db.session.commit()

        if not User.query.filter_by(role=admin_role).first():
            admin_user = User(
                id_user='admin',
                nom='Admin',
                prenom='Admin',
                mdp='admin',  # Hash the password
                role_id=admin_role.id
            )
            db.session.add(admin_user)
            db.session.commit()

    def __repr__(self):
        return f"User('{self.id_user}', '{self.role.name}')"

class Client(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    id_cli = db.Column(db.String(10), unique=True, nullable=False)
    siret = db.Column(db.String(10), unique=True, nullable=False)
    nom_entreprise = db.Column(db.String(100), nullable=False)
    adresse = db.Column(db.String(100), nullable=False)
    factures = db.relationship('Facture', backref='client', cascade="all, delete-orphan")

    @classmethod
    def next_id(cls):
        last_id = cls.query.order_by(cls.id.desc()).first()
        if last_id and '_' in last_id.id_cli:
            new_id = int(last_id.id_cli.split('_')[1]) + 1
        else:
            new_id = 1
        return f"cli_{new_id:03d}"

class Presta(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    id_pres = db.Column(db.String(100), unique=True, nullable=False)
    nom = db.Column(db.String(100), nullable=False)
    prenom = db.Column(db.String(100), nullable=False)
    dateintegr = db.Column(db.Date, nullable=False)
    email = db.Column(db.String(100), nullable=False)
    actif = db.Column(db.Boolean, default=True)
    tjm = db.Column(db.Integer, nullable=False)
    presta_factures = db.relationship('PrestaFacture', backref='presta', cascade="all, delete-orphan")

    @classmethod
    def next_id(cls):
        last_id = cls.query.order_by(cls.id.desc()).first()
        if last_id and '_' in last_id.id_pres:
            new_id = int(last_id.id_pres.split('_')[1]) + 1
        else:
            new_id = 1
        return f"presta_{new_id:03d}"

class Facture(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    num_facture = db.Column(db.String(100), unique=True, nullable=False)
    date_facture = db.Column(db.Date, nullable=False)
    client_id = db.Column(db.Integer, db.ForeignKey('client.id', ondelete='CASCADE'), nullable=False)
    etat_facture = db.Column(db.Boolean, default=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id', ondelete='CASCADE'), nullable=False)

    user = db.relationship('User', backref=db.backref('factures', lazy=True))
    presta_factures = db.relationship('PrestaFacture', backref='facture', cascade="all, delete-orphan")

    def __repr__(self):
        return f"Facture('{self.num_facture}', '{self.date_facture}', '{self.client_id}', '{self.user_id}')"

    @property
    def montant_total_ht(self):
        return sum(presta.montant for presta in self.presta_factures)

    @property
    def montant_total_ttc(self):
        taux_tva = 0.20  # Exemple de taux de TVA à 20%, adaptez selon vos besoins
        montant_ht = sum(presta.montant for presta in self.presta_factures)
        montant_ttc = montant_ht * (1 + taux_tva)
        return montant_ttc

    @property
    def payee(self):
        return self.etat_facture

    def marquer_comme_payee(self):
        self.etat_facture = True
        db.session.commit()

    def marquer_comme_non_payee(self):
        self.etat_facture = False
        db.session.commit()

class PrestaFacture(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    facture_id = db.Column(db.Integer, db.ForeignKey('facture.id', ondelete='CASCADE'), nullable=False)
    presta_id = db.Column(db.Integer, db.ForeignKey('presta.id', ondelete='CASCADE'), nullable=False)
    nbr_jours = db.Column(db.Float, nullable=False)
    montant = db.Column(db.Float, nullable=False)

    def __repr__(self):
        return f"PrestaFacture('{self.facture_id}', '{self.presta_id}', '{self.nbr_jours}', '{self.montant}')"



# Créer les tables avant la première requête
with app.app_context():
    db.create_all()
    Role.insert_roles()
    User.insert_admin()


@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

def admin_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not current_user.is_authenticated or current_user.role.name != 'admin':
            abort(403)
        return f(*args, **kwargs)
    return decorated_function

@app.route('/role/add', methods=['GET', 'POST'])
@login_required
@admin_required
def add_role():
    form = RoleForm()
    if form.validate_on_submit():
        new_role = Role(name=form.name.data)
        db.session.add(new_role)
        db.session.commit()
        flash('Le rôle a été ajouté avec succès.', 'success')
        return redirect(url_for('roles'))
    return render_template('role/ajout_role.html', form=form)

@app.route('/logout')
@login_required
def logout():
    # Mettre à jour le statut d'activité de l'utilisateur dans la base de données
    current_user.is_active = False  # Supposant que vous avez un champ is_active dans votre modèle User
    db.session.commit()

    # Déconnexion de l'utilisateur
    logout_user()

    # Redirection vers la page d'accueil ou une autre page après la déconnexion
    return redirect(url_for('index'))
# Route pour modifier un rôle
@app.route('/role/<int:role_id>/update', methods=['GET', 'POST'])
@login_required
@admin_required
def update_role(role_id):
    role = Role.query.get_or_404(role_id)
    form = UpdateRoleForm()
    if form.validate_on_submit():
        role.name = form.name.data
        db.session.commit()
        flash('Le rôle a été modifié avec succès.', 'success')
        return redirect(url_for('roles'))
    elif request.method == 'GET':
        form.name.data = role.name
    return render_template('role/update_role.html', form=form)

# Route pour supprimer un rôle
@app.route('/role/<int:role_id>/delete', methods=['POST', 'GET'])
@login_required
@admin_required
def delete_role(role_id):
    role = Role.query.get_or_404(role_id)

    # Vérifiez si le rôle est encore associé à des utilisateurs
    users_with_role = User.query.filter_by(role_id=role_id).all()
    if users_with_role:
        flash('Ce rôle est encore associé à des utilisateurs et ne peut pas être supprimé.', 'danger')
        return redirect(url_for('roles'))

    # Si aucun utilisateur n'est associé, supprimez le rôle
    db.session.delete(role)
    db.session.commit()
    flash('Le rôle a été supprimé avec succès.', 'success')
    return redirect(url_for('roles'))



@app.route('/roles')
@login_required
@admin_required
def roles():
    page = request.args.get('page', 1, type=int)
    per_page = 15  # Nombre d'utilisateurs par page
    roles = Role.query.paginate(page=page, per_page=per_page)
    form = ChangeStateForm()
    return render_template('role/roles.html', roles=roles, form=form)


@app.route('/users')
@login_required
@admin_required
def tous_users():
    page = request.args.get('page', 1, type=int)
    per_page = 10  # Nombre d'utilisateurs par page
    users = User.query.paginate(page=page, per_page=per_page)
    form = ChangeStateForm()
    return render_template('users/tous_users.html', users=users, form=form)

# Route pour ajouter un nouvel utilisateur
@app.route('/ajout_utilisateur', methods=['GET', 'POST'])
@login_required
@admin_required
def ajout_user():
    form = UserForm()
    form.role.choices = [(role.id, role.name) for role in Role.query.all()]

    if form.validate_on_submit():
        new_user = User(
            id_user=form.id_user.data,
            mdp=form.mdp.data,
            nom=form.nom.data,
            prenom=form.prenom.data,
            role_id=form.role.data
        )
        db.session.add(new_user)
        db.session.commit()
        flash('Utilisateur ajouté avec succès!', 'success')
        return redirect(url_for('ajout_user'))

    return render_template('users/ajout_user.html', form=form)

@app.route('/facture/<int:facture_id>/marquer_payee', methods=['POST'])
@login_required
@admin_required
def marquer_payee(facture_id):
    facture = Facture.query.get_or_404(facture_id)
    facture.payee = True
    db.session.commit()
    return redirect(url_for('accueil_agent'))  # Redirige vers une autre route après la mise à jour

@app.route('/facture/<int:facture_id>/marquer_payee', methods=['POST'])
@login_required
@admin_required
def marquer_non_payee(facture_id):
    facture = Facture.query.get_or_404(facture_id)
    facture.payee = False
    db.session.commit()
    return redirect(url_for('accueil_agent'))  # Redirige vers une autre route après la mise à jour


@app.route('/modifier_utilisateur/<int:id>', methods=['GET', 'POST'])
@login_required
@admin_required
def modifier_user(id):
    user = User.query.get_or_404(id)
    form = UpdateUserForm(obj=user)
    form.role.choices = [(role.id, role.name) for role in Role.query.all()]

    if form.validate_on_submit():
        user.id_user = form.id_user.data
        user.nom = form.nom.data
        user.prenom = form.prenom.data
        user.mdp = form.mdp.data
        user.role_id = form.role.data
        db.session.commit()
        flash('Utilisateur modifié avec succès!', 'success')
        return redirect(url_for('tous_users'))

    return render_template('users/modifier_user.html', form=form, user=user)

@app.route('/supprimer_user/<int:id>', methods=['GET', 'POST'])
@login_required
@admin_required
def supprimer_user(id):
    user = User.query.get_or_404(id)
    form = DeleteuserForm()

    if form.validate_on_submit():
        # Vérifiez si l'utilisateur a des factures associées
        factures = Facture.query.filter_by(user_id=id).all()
        if factures:
            # Affichez un message d'erreur si des factures sont encore associées
            flash('Cet utilisateur a des factures associées. Veuillez supprimer toutes les factures avant de supprimer l’utilisateur.', 'danger')
            return redirect(url_for('supprimer_user', id=id))
        
        # Supprimez l'utilisateur si aucune facture n'est associée
        db.session.delete(user)
        db.session.commit()
        flash('Utilisateur supprimé avec succès!', 'success')
        return redirect(url_for('tous_users'))

    return render_template('users/supprimer_user.html', form=form, user=user)


@app.route('/changer_etat_presta/<int:id>', methods=['POST'])
@login_required
@admin_required
def changer_etat_presta(id):
    presta = Presta.query.get_or_404(id)
    presta.actif = not presta.actif  # Inversion de l'état actif
    db.session.commit()
    flash(f'État actif de {presta.nom} {presta.prenom} modifié!', 'success')
    return redirect(url_for('tous_prestataires'))



@app.route('/presta', methods=['GET', 'POST'])
@login_required
def ajout_presta():
    form = prestaForm()
    if form.validate_on_submit():
        new_presta = Presta(
            id_pres=Presta.next_id(),
            nom=form.nom.data,
            prenom=form.prenom.data,
            dateintegr=form.dateintegr.data,
            email=form.email.data,
            tjm=form.tjm.data
        )
        db.session.add(new_presta)
        db.session.commit()
        flash('Prestataire ajouté!', 'success')
        return redirect(url_for('ajout_presta'))
    return render_template('prestataire/prestataire.html', form=form)


@app.route('/client', methods=['GET', 'POST'])
@login_required
def ajout_client():
    form = clientForm()
    if form.validate_on_submit():
        new_client = Client(
            id_cli=Client.next_id(),
            siret=form.siret.data,
            nom_entreprise=form.nom_entreprise.data,
            adresse=form.adresse.data
        )
        db.session.add(new_client)
        db.session.commit()
        flash('Client ajouté!', 'success')
        return redirect(url_for('ajout_client'))
    return render_template('client/client.html', form=form)

@app.route('/tous_prestataires')
@login_required
@admin_required
def tous_prestataires():
    page = request.args.get('page', 1, type=int)
    per_page = 4  # Nombre d'éléments par page
    prestataires = Presta.query.paginate(page=page, per_page=per_page)
    form = ChangeStateForm()
    return render_template('prestataire/toutprestataire.html', prestataires=prestataires, form=form)

@app.route('/tous_clients')
@login_required
@admin_required
def tous_clients():
    page = request.args.get('page', 1, type=int)
    per_page = 7  # Nombre d'éléments par page
    clients = Client.query.paginate(page=page, per_page=per_page)
    return render_template('client/toutclient.html', clients=clients)

@app.route('/facture', methods=['GET', 'POST'])
@login_required
def ajout_facture():
    form = FactureForm()

    # Charger les choix pour le champ client
    form.client.choices = [(client.id, client.nom_entreprise) for client in Client.query.all()]

    if form.validate_on_submit():
        # Génération automatique du numéro de facture
        last_facture = Facture.query.order_by(Facture.id.desc()).first()
        if last_facture:
            last_num_facture = last_facture.num_facture
            num_facture_parts = last_num_facture.split('_')
            current_num = int(num_facture_parts[1]) + 1
            new_num_facture = f"{num_facture_parts[0]}_{current_num:03}"
        else:
            new_num_facture = f"fact_001"  # Première facture

        # Stockage temporaire des données de formulaire dans la session
        session['num_facture'] = new_num_facture
        session['date_facture'] = form.date_facture.data.strftime("%Y-%m-%d")
        session['client_id'] = form.client.data
        session['nombre_prestataires'] = form.nombre_prestataires.data
        session['user_id'] = current_user.id  # Ajouter l'ID de l'utilisateur actuel

        # Rediriger vers la page pour ajouter des prestataires
        return redirect(url_for('ajout_prestataires_facture'))

    return render_template('facture/facture.html', form=form)

@app.route('/ajout_prestataires_facture', methods=['GET', 'POST'])
@login_required
def ajout_prestataires_facture():
    if 'nombre_prestataires' not in session:
        session['nombre_prestataires'] = 1  # Default to 1 prestataire if not set

    nombre_prestataires = session.get('nombre_prestataires')
    form = FacturePrestaForm()

    # Ensure the form has the correct number of prestataires
    while len(form.prestataires) < nombre_prestataires:
        form.prestataires.append_entry()

    prestataires = Presta.query.filter_by(actif=True).all()

    for presta_form in form.prestataires:
        presta_form.prestataire.choices = [(presta.id, f"{presta.nom} {presta.prenom}") for presta in prestataires]

    if form.validate_on_submit():
        num_facture = session.get('num_facture')
        date_facture = session.get('date_facture')
        client_id = session.get('client_id')
        user_id = session.get('user_id')  # Récupérer l'ID de l'utilisateur

        if not (num_facture and date_facture and client_id and user_id):
            flash('Données de facture manquantes!', 'danger')
            return redirect(url_for('ajout_facture'))

        # Vérification si le num_facture existe déjà
        if Facture.query.filter_by(num_facture=num_facture).first():
            flash(f'Le numéro de facture {num_facture} existe déjà!', 'danger')
            return redirect(url_for('ajout_facture'))

        try:
            date_facture = datetime.strptime(date_facture, '%Y-%m-%d')
        except ValueError:
            flash('Format de date invalide!', 'danger')
            return redirect(url_for('ajout_facture'))

        # Variable pour vérifier s'il y a au moins un prestataire associé
        has_prestataire = False

        new_facture = Facture(
            num_facture=num_facture,
            date_facture=date_facture,
            client_id=client_id,
            user_id=user_id  # Assigner l'ID de l'utilisateur
        )
        db.session.add(new_facture)
        db.session.flush()  # Flusher pour obtenir l'ID de la facture avant de continuer

        for presta_item in form.prestataires:
            prestataire_id = presta_item.prestataire.data
            nbr_jours = presta_item.nbr_jours.data

            if prestataire_id:  # Vérifiez si un prestataire est sélectionné
                has_prestataire = True
                presta = Presta.query.get(prestataire_id)
                montant = presta.tjm * nbr_jours

                new_presta_facture = PrestaFacture(
                    facture_id=new_facture.id,
                    presta_id=prestataire_id,
                    nbr_jours=nbr_jours,
                    montant=montant
                )
                db.session.add(new_presta_facture)

        if not has_prestataire:
            db.session.rollback()  # Annuler l'ajout de la facture si aucun prestataire
            flash('Vous devez ajouter au moins un prestataire à la facture.', 'danger')
            return redirect(url_for('ajout_prestataires_facture'))

        db.session.commit()

        flash('Prestataires ajoutés à la facture!', 'success')
        return redirect(url_for('ajout_facture'))

    return render_template('facture/ajout_prestataires_facture.html', form=form)


@app.route('/modifier_etat_facture/<int:id>', methods=['GET', 'POST'])
@login_required
@admin_required
def modifier_etat_facture(id):
    facture = Facture.query.get_or_404(id)
    facture.etat_facture = not facture.etat_facture  # Inversion de l'état de la facture
    db.session.commit()
    flash(f"État de la facture {facture.num_facture} modifié!", 'success')
    return redirect(url_for('toutes_factures'))


@app.route('/modifier_client/<string:id>', methods=['GET', 'POST'])
@login_required
@admin_required
def modifier_client(id):
    client = Client.query.filter_by(id_cli=id).first_or_404()
    form = UpdateClientForm(obj=client)
    if form.validate_on_submit():
        client.siret = form.siret.data
        client.nom_entreprise = form.nom_entreprise.data
        client.adresse = form.adresse.data
        db.session.commit()
        flash('Client modifié!', 'success')
        return redirect(url_for('tous_clients'))
    return render_template('client/modifier_client.html', form=form)

@app.route('/supprimer_client/<string:id>', methods=['GET', 'POST'])
@login_required
@admin_required
def supprimer_client(id):
    client = Client.query.filter_by(id_cli=id).first_or_404()
    form = DeleteClientForm()
    
    if form.validate_on_submit():
        # Récupérer toutes les factures associées à ce client
        factures_associées = Facture.query.filter_by(client_id=client.id).all()
        
        # Supprimer les associations dans la table PrestaFacture pour chaque facture
        for facture in factures_associées:
            PrestaFacture.query.filter_by(facture_id=facture.id).delete(synchronize_session=False)
            
            # Supprimer la facture elle-même
            db.session.delete(facture)
        
        # Supprimer le client
        db.session.delete(client)
        
        # Commit des suppressions
        db.session.commit()
        
        flash('Client, factures associées et associations prestataires supprimés!', 'success')
        return redirect(url_for('tous_clients'))
    
    return render_template('client/supprimer_client.html', form=form, client=client)

@app.route('/modifier_presta/<string:id>', methods=['GET', 'POST'])
@login_required
@admin_required
def modifier_presta(id):
    presta = Presta.query.filter_by(id_pres=id).first_or_404()
    form = UpdateprestaForm(obj=presta)  # Préremplir le formulaire avec les données du prestataire existant

    if form.validate_on_submit():
        presta.nom = form.nom.data
        presta.prenom = form.prenom.data
        presta.dateintegr = form.dateintegr.data
        presta.email = form.email.data
        presta.tjm = form.tjm.data
        
        db.session.commit()
        flash('Prestataire modifié!', 'success')
        return redirect(url_for('tous_prestataires'))

    return render_template('prestataire/modifier_presta.html', form=form)

@app.route('/supprimer_presta/<string:id>', methods=['GET', 'POST'])
@login_required
@admin_required
def supprimer_presta(id):
    presta = Presta.query.filter_by(id_pres=id).first_or_404()
    form = DeleteprestaForm()
    
    if form.validate_on_submit():
        # Vérifiez s'il y a des prestations associées à ce prestataire dans des factures
        prestations_associées = PrestaFacture.query.filter_by(presta_id=presta.id).all()
        
        for prestation in prestations_associées:
            db.session.delete(prestation)  # Supprimez les prestations associées au prestataire
        
        db.session.delete(presta)  # Supprimez le prestataire lui-même
        db.session.commit()
        
        # Vérifiez si la facture est vide et supprimez-la si nécessaire
        for prestation in prestations_associées:
            facture = Facture.query.filter_by(num_facture=prestation.facture_id).first()
            if facture and facture.est_vide():
                db.session.delete(facture)
                flash('Facture vide supprimée!', 'success')
        
        db.session.commit()
        
        flash('Prestataire et prestations associées supprimés!', 'success')
        return redirect(url_for('tous_prestataires'))
    
    return render_template('prestataire/supprimer_presta.html', form=form, presta=presta)

@app.route('/supprimer_facture/<int:id>', methods=['GET', 'POST'])
@login_required
@admin_required
def supprimer_facture(id):
    facture = Facture.query.get_or_404(id)
    form = DeletefactureForm()

    if form.validate_on_submit():
        try:
            # Supprimer la facture (avec cascade en place, les PrestaFacture associés seront supprimés)
            db.session.delete(facture)
            db.session.commit()

            flash('Facture supprimée avec succès!', 'success')
            return redirect(url_for('toutes_factures'))

        except Exception as e:
            db.session.rollback()
            flash(f'Erreur lors de la suppression de la facture : {e}', 'danger')

    return render_template('facture/supprimer_facture.html', form=form)

@app.route('/toutes_factures')
@login_required
@admin_required
def toutes_factures():
    page = request.args.get('page', 1, type=int)
    per_page = 4  # Nombre d'éléments par page
    factures = Facture.query.paginate(page=page, per_page=per_page)
    form = UpdateEtatFactureForm()
    return render_template('facture/toutes_factures.html', factures=factures, form=form)

@app.route('/toutes_factures_agent')
@login_required
def toutes_factures_agent():
    page = request.args.get('page', 1, type=int)
    per_page = 4  # Nombre d'éléments par page
    factures = Facture.query.paginate(page=page, per_page=per_page)
    return render_template('facture/toutes_factures_agent.html', factures=factures)

@app.route('/facture/<int:id>')
@login_required
def detail_facture(id):
    facture = Facture.query.get_or_404(id)
    prestations = facture.presta_factures  # Utilisez le nouveau nom du backref
    montant_total_ht = facture.montant_total_ht
    return render_template('facture/detail_facture.html', facture=facture, prestations=prestations, montant_total_ht=montant_total_ht)

@app.template_filter('montant_en_lettres')
def montant_en_lettres(decimal):
    partie_entiere = int(decimal)
    mots_entiers = num2words(partie_entiere, lang='fr').replace('-', ' ').title() + ' DH'

    # Convertir la partie décimale en mots
    partie_decimale = f"{decimal:.5f}".split('.')[1]  # Obtenir la partie décimale sous forme de chaîne avec cinq chiffres après la virgule

    mots_decimaux = num2words(int(partie_decimale), lang='fr').replace('-', ' ').title()

    return f"{mots_entiers} virgule {mots_decimaux}"

@app.route('/telecharger_pdf/<int:id>')
@login_required
def facture_pdf(id):
    facture = Facture.query.get_or_404(id)
    prestations = facture.presta_factures  # Use the correct attribute here
    montant_total_ht = facture.montant_total_ht
    montant_en_lettres = num2words(montant_total_ht, lang='fr').replace('-', ' ').title() + ' DH'
    
    html = render_template('facture/facture_pdf.html', facture=facture, prestations=prestations, montant_total_ht=montant_total_ht, montant_en_lettres=montant_en_lettres)
    
    # Convert HTML to PDF
    pdf = HTML(string=html).write_pdf()

    # Create a Flask response to send the PDF file
    response = make_response(pdf)
    response.headers['Content-Type'] = 'application/pdf'
    response.headers['Content-Disposition'] = f'attachment; filename=facture_{facture.num_facture}.pdf'

    return response

@app.route('/admin/accueil_agent')
@login_required
def accueil_agent():
    return render_template('agent/accueil_agent.html')

@app.route('/admin/accueil_admin')
def accueil_admin():
    return render_template('admin/accueil_admin.html')




@app.route('/', methods=['GET', 'POST'])
def index():
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(id_user=form.id_user.data).first()
        if user and user.mdp == form.mdp.data:
            login_user(user)
            if user.role.name == 'admin':
                return redirect(url_for('accueil_admin'))
            else:
                return redirect(url_for('accueil_agent'))
        else:
            flash('Identifiant ou mot de passe incorrect.', 'danger')
    return render_template('index.html', form=form)

@app.route('/registre', methods=['GET', 'POST'])
def registre():
    form = RegistreForm()
    
    # Find the 'agent_facturation' role
    agent_facturation_role = Role.query.filter_by(name='agent_facturation').first()
    
    # If 'agent_facturation' role does not exist, handle the error
    if not agent_facturation_role:
        flash('Role "agent_facturation" not found.', 'error')
        return render_template('registre.html', form=form)
    
    # Handle form submission
    if form.validate_on_submit():
        new_user = User(
            id_user=form.id_user.data,
            nom=form.nom.data,
            prenom=form.prenom.data,
            mdp=form.mdp.data,
            role_id=agent_facturation_role.id
        )
        db.session.add(new_user)
        db.session.commit()
        flash('Utilisateur ajouté avec succès!', 'success')
        return redirect(url_for('index'))
    
    return render_template('registre.html', form=form)

if __name__ == '__main__':
    app.run(debug=True)