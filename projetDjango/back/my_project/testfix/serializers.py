from rest_framework import serializers
from .models import Client, Presta, Facture, PrestaFacture, Role
from django.core.exceptions import ValidationError
from django.contrib.auth.password_validation import validate_password


class ClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = '__all__'

class PrestaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Presta
        fields = '__all__'

class PrestaFactureSerializer(serializers.ModelSerializer):
    montant = serializers.SerializerMethodField()
    nom_presta = serializers.SerializerMethodField()
    tjm = serializers.SerializerMethodField()

    class Meta:
        model = PrestaFacture
        fields = ['id', 'facture', 'presta', 'nbr_jours','tjm', 'montant', 'nom_presta']

    def get_montant(self, obj):
        return obj.montant
    
    def get_tjm(self, obj):
        # Remplacez ceci par la logique pour obtenir le TJM du prestataire
        return obj.presta.tjm
    
    def get_nom_presta(self, obj):
        return obj.presta.nom

class FactureSerializer(serializers.ModelSerializer):
    client_name = serializers.SerializerMethodField()
    class Meta:
        model = Facture
        fields = ['id', 'num_facture', 'date', 'client_name', 'etat_facture']

    def create(self, validated_data):
        return Facture.objects.create(**validated_data)

    def get_client_name(self, obj):
        return obj.client.nom_entreprise 
    
    def update(self, instance, validated_data):
        instance.date = validated_data.get('date', instance.date)
        instance.client = validated_data.get('client', instance.client)
        instance.etat_facture = validated_data.get('etat_facture', instance.etat_facture)
        instance.save()
        return instance

class RoleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Role
        fields = '__all__'

class FactureDetailSerializer(serializers.ModelSerializer):
    client = serializers.StringRelatedField()
    presta_factures = PrestaFactureSerializer(many=True)
    total = serializers.SerializerMethodField()
    total_ttc = serializers.SerializerMethodField()

    class Meta:
        model = Facture
        fields = ['num_facture', 'date', 'client', 'presta_factures', 'total', 'total_ttc']

    def get_total(self, obj):
        return sum(pf.montant for pf in obj.presta_factures.all())

    def get_total_ttc(self, obj):
        total = self.get_total(obj)
        return total * 1.20

class PrestaFactureCreateUpdateSerializer(serializers.ModelSerializer):
    montant = serializers.SerializerMethodField()
    nom_presta = serializers.SerializerMethodField()
    tjm = serializers.SerializerMethodField()

    class Meta:
        model = PrestaFacture
        fields = ['id', 'facture', 'presta', 'nbr_jours', 'montant', 'nom_presta','tjm']

    def get_montant(self, obj):
        return obj.montant

    def get_nom_presta(self, obj):
        return obj.presta.nom
    
    def get_tjm(self, obj):
        return obj.presta.tjm

    def create(self, validated_data):
        return PrestaFacture.objects.create(**validated_data)

    def update(self, instance, validated_data):
        instance.presta = validated_data.get('presta', instance.presta)
        instance.nbr_jours = validated_data.get('nbr_jours', instance.nbr_jours)
        instance.save()
        return instance
