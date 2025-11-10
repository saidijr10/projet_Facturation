from flask_wtf import FlaskForm
from wtforms import PasswordField,StringField, BooleanField, IntegerField, DecimalField, SelectField, FieldList, FormField, SubmitField, DateField
from wtforms.validators import DataRequired, Regexp, NumberRange, Length

class UpdateEtatFactureForm(FlaskForm):
    etat_facture = BooleanField('Facture payée')
    submit = SubmitField('Modifier état')


class prestaForm(FlaskForm):
    nom = StringField('Nom', validators=[DataRequired()])
    prenom = StringField('Prénom', validators=[DataRequired()])
    dateintegr = DateField('Date d\'intégration', validators=[DataRequired()])
    email = StringField('Email', validators=[DataRequired(), Regexp(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', message="Adresse email invalide : ceciest.un@exemple.com")])
    actif = BooleanField('Actif')  # Champ pour l'état actif
    tjm = StringField('TJM', validators=[DataRequired()])
    submit = SubmitField('Ajouter')
    
class clientForm(FlaskForm):
    siret = StringField('Siret', validators=[DataRequired()])
    nom_entreprise = StringField('Nom Entreprise', validators=[DataRequired()])
    adresse = StringField('Adresse', validators=[DataRequired(), Regexp(r'^\d{1,3}\s+[A-Za-z]+\s+\d{5,6}\s+[A-Za-z\s]+$', message="Adresse invalide : 10 ceci est 10000 un example")])
    submit = SubmitField('Add client')

class UpdateClientForm(FlaskForm):
    siret = StringField('Siret', validators=[DataRequired()])
    nom_entreprise = StringField('Nom Entreprise', validators=[DataRequired()])
    adresse = StringField('Adresse', validators=[DataRequired(), Regexp(r'^\d{1,3}\s+[A-Za-z]+\s+\d{5,6}\s+[A-Za-z\s]+$', message="Adresse invalide : 10 ceci est 10000 un example")])
    submit = SubmitField('Update client')

class DeleteClientForm(FlaskForm):
    submit = SubmitField('Delete client')

class UpdateprestaForm(FlaskForm):
    nom = StringField('Nom', validators=[DataRequired()])
    prenom = StringField('Prénom', validators=[DataRequired()])
    dateintegr = DateField('Date d\'intégration', format='%Y-%m-%d', validators=[DataRequired()])
    email = StringField('Email', validators=[DataRequired() , Regexp(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', message="Adresse email invalide : ceciest.un@exemple.com")])
    tjm = IntegerField('TJM', validators=[DataRequired()])
    submit = SubmitField('Update prestataire')

class DeleteprestaForm(FlaskForm):
    submit = SubmitField('Delete prestataire')

class PrestaItemForm(FlaskForm):
    prestataire = SelectField('Prestataire', coerce=int, validators=[DataRequired()])
    nbr_jours = DecimalField('Nombre de jours', validators=[DataRequired(), NumberRange(min=0.25)], places=2)

class FacturePrestaForm(FlaskForm):
    prestataires = FieldList(FormField(PrestaItemForm), min_entries=1)
    submit = SubmitField('Ajouter Prestataires à la Facture')

class FactureForm(FlaskForm):
    date_facture = DateField('Date de Facture', format='%Y-%m-%d', validators=[DataRequired()])
    client = SelectField('Client', coerce=int, validators=[DataRequired()])
    nombre_prestataires = IntegerField('Nombre de Prestataires', validators=[DataRequired(), NumberRange(min=1)])
    submit = SubmitField('Créer Facture')

class DeletefactureForm(FlaskForm):
    submit = SubmitField('Delete facture')

class ChangeStateForm(FlaskForm):
    submit = SubmitField('Changer État')


class UserForm(FlaskForm):
    id_user = StringField('identifiant', validators=[DataRequired()])
    mdp = PasswordField('Mot de passe', validators=[DataRequired()])
    nom = StringField('Nom', validators=[DataRequired()])  
    prenom = StringField('Prénom', validators=[DataRequired()])
    role = SelectField('Roles', validators=[DataRequired()])
    submit = SubmitField('Add client')

class UpdateUserForm(FlaskForm):
    id_user = StringField('Identifiant Utilisateur', validators=[DataRequired(), Length(max=10)])
    mdp =PasswordField('Mot de passe', validators=[DataRequired(), Length(max=100)])
    nom = StringField('Nom', validators=[DataRequired()])  
    prenom = StringField('Prénom', validators=[DataRequired()])
    role = SelectField('Rôle', coerce=int, validators=[DataRequired()])
    submit = SubmitField('Modifier')

class DeleteuserForm(FlaskForm):
    submit = SubmitField('Delete user')

class RoleForm(FlaskForm):
    name = StringField('Nom du rôle', validators=[DataRequired()])
    submit = SubmitField('Ajouter')

class UpdateRoleForm(FlaskForm):
    name = StringField('Nom du rôle', validators=[DataRequired()])
    submit = SubmitField('Modifier')

class DeleteRoleForm(FlaskForm):
    submit = SubmitField('Supprimer')

class LoginForm(FlaskForm):
    id_user = StringField('ID Utilisateur', validators=[DataRequired()])
    mdp = PasswordField('Mot de Passe', validators=[DataRequired()])
    submit = SubmitField('Se Connecter')
    
class RegistreForm(FlaskForm):
    id_user = StringField('identifiant', validators=[DataRequired()])
    mdp = PasswordField('Mot de passe', validators=[DataRequired()])
    nom = StringField('Nom', validators=[DataRequired()])  
    prenom = StringField('Prénom', validators=[DataRequired()])
    submit = SubmitField('creer utilisateur')