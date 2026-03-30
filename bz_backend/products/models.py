from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=200)
    price = models.IntegerField(default=0)
    image = models.ImageField(upload_to='products/')
    category = models.CharField(max_length=100, default="baby")
    age = models.CharField(max_length=100)   # NEW
    color = models.CharField(max_length=100) # NEW

    def __str__(self):
        return self.name