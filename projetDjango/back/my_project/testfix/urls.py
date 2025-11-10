from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import  FactureDetailView, next_facture_number,ClientViewSet, PrestaViewSet, FactureViewSet, PrestaFactureViewSet, RoleViewSet

router = DefaultRouter()
router.register(r'clients', ClientViewSet)
router.register(r'prestataires', PrestaViewSet)
router.register(r'factures', FactureViewSet)
router.register(r'presta_factures', PrestaFactureViewSet)
router.register(r'roles', RoleViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
    path('factures/next-number/', next_facture_number, name='next-facture-number'),
    path('facturesd/<str:num_facture>/', FactureDetailView.as_view(), name='facture-detail'),
]

