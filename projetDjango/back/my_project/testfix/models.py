from django.db import models

class Role(models.Model):
    name = models.CharField(max_length=50, unique=True)

    @staticmethod
    def insert_roles():
        roles = ['admin', 'agent_facturation']
        for role in roles:
            Role.objects.get_or_create(name=role)

    def __str__(self):
        return self.name


class Client(models.Model):
    id_cli = models.CharField(max_length=20, unique=True, editable=False)
    siret = models.CharField(max_length=14, unique=True)
    nom_entreprise = models.CharField(max_length=100)
    adresse = models.CharField(max_length=100)

    def save(self, *args, **kwargs):
        if not self.id_cli:
            max_id = Client.objects.all().aggregate(max_id=models.Max('id_cli'))['max_id']
            next_id = int(max_id.split('_')[1]) + 1 if max_id else 1
            self.id_cli = f'cli_{next_id:03d}'
        super().save(*args, **kwargs)

    def __str__(self):
        return self.nom_entreprise

class Presta(models.Model):
    id_pres = models.CharField(max_length=20, unique=True, editable=False)
    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    dateintegr = models.DateField()
    email = models.EmailField(max_length=100)
    actif = models.BooleanField(default=True)
    tjm = models.IntegerField()

    def save(self, *args, **kwargs):
        if not self.id_pres:
            max_id = Presta.objects.all().aggregate(max_id=models.Max('id_pres'))['max_id']
            next_id = int(max_id.split('_')[1]) + 1 if max_id else 1
            self.id_pres = f'presta_{next_id:03d}'
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.nom} {self.prenom}"

class Facture(models.Model):
    num_facture = models.CharField(max_length=20, unique=True, editable=False)
    client = models.ForeignKey(Client, on_delete=models.CASCADE)
    date = models.DateField()
    etat_facture = models.BooleanField(default=False)

    def save(self, *args, **kwargs):
        if not self.num_facture:
            max_id = Facture.objects.all().aggregate(max_id=models.Max('num_facture'))['max_id']
            next_id = int(max_id.split('_')[1]) + 1 if max_id else 1
            self.num_facture = f'facture_{next_id:03d}'
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Facture {self.num_facture} - {self.client.nom_entreprise}"

class PrestaFacture(models.Model):
    facture = models.ForeignKey(Facture, on_delete=models.CASCADE, related_name='presta_factures')
    presta = models.ForeignKey(Presta, on_delete=models.CASCADE)
    nbr_jours = models.FloatField()
    
    @property
    def montant(self):
        return self.presta.tjm * self.nbr_jours

    def __str__(self):
        return f"Facture {self.facture.num_facture} - Presta {self.presta.nom}"

