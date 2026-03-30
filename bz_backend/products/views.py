from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Product
from .serializers import ProductSerializer
from rest_framework.generics import RetrieveAPIView

@api_view(['GET'])
def product_list(request):
    category = request.GET.get('category')

    if category:
        products = Product.objects.filter(category__icontains=category)
    else:
        products = Product.objects.all()

    serializer = ProductSerializer(products, many=True, context={'request': request})
    return Response(serializer.data)

   
class ProductDetailView(RetrieveAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer