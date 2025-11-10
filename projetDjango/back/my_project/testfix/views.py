from rest_framework import viewsets, status, generics
from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework.exceptions import NotFound
from django.http import Http404
from .models import Client, Presta, Facture, PrestaFacture, Role
from .serializers import FactureDetailSerializer, PrestaFactureCreateUpdateSerializer, ClientSerializer, PrestaSerializer, FactureSerializer, PrestaFactureSerializer, RoleSerializer

class ClientViewSet(viewsets.ModelViewSet):
    queryset = Client.objects.all()
    serializer_class = ClientSerializer

class PrestaViewSet(viewsets.ModelViewSet):
    queryset = Presta.objects.all()
    serializer_class = PrestaSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        actif = self.request.query_params.get('actif')
        if actif is not None:
            actif = actif.lower() == 'true'
            queryset = queryset.filter(actif=actif)
        return queryset
    
class FactureViewSet(viewsets.ModelViewSet):
    queryset = Facture.objects.all()
    serializer_class = FactureSerializer

    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        presta_factures_data = data.pop('presta_factures', [])

        facture_serializer = self.get_serializer(data=data)
        facture_serializer.is_valid(raise_exception=True)
        facture = facture_serializer.save()

        for presta_facture_data in presta_factures_data:
            presta_facture_data['facture'] = facture.id
            presta_facture_serializer = PrestaFactureSerializer(data=presta_facture_data)
            presta_facture_serializer.is_valid(raise_exception=True)
            presta_facture_serializer.save()

        headers = self.get_success_headers(facture_serializer.data)
        return Response(facture_serializer.data, status=status.HTTP_201_CREATED, headers=headers)
    
    def get_object(self):
        num_facture = self.kwargs.get('pk')
        try:
            return Facture.objects.get(num_facture=num_facture)
        except Facture.DoesNotExist:
            raise NotFound("Facture not found.")

    def partial_update(self, request, *args, **kwargs):
        facture = self.get_object()
        data = request.data
        etat_facture = data.get('etat_facture')
        if etat_facture is not None:
            facture.etat_facture = etat_facture
            facture.save()
        return Response(self.get_serializer(facture).data)
        
    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)
    
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        self.perform_destroy(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)

    def perform_destroy(self, instance):
        instance.delete()

class PrestaFactureViewSet(viewsets.ModelViewSet):
    queryset = PrestaFacture.objects.all()
    serializer_class = PrestaFactureCreateUpdateSerializer       

class RoleViewSet(viewsets.ModelViewSet):
    queryset = Role.objects.all()
    serializer_class = RoleSerializer

@api_view(['GET'])
def next_facture_number(request):
    max_num_facture = Facture.objects.all().aggregate(max_id=models.Max('num_facture'))['max_id']
    next_id = int(max_num_facture.split('_')[1]) + 1 if max_num_facture else 1
    next_num_facture = f'facture_{next_id:03d}'
    return Response({'next_num_facture': next_num_facture})

class FactureDetailView(generics.RetrieveAPIView):
    queryset = Facture.objects.all()
    serializer_class = FactureDetailSerializer
    lookup_field = 'num_facture'
