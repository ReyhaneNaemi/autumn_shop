from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import RegexValidator, MinLengthValidator

class user_register(AbstractUser):
    birthday=models.DateField(null=True)
    phone = models.CharField(
        unique=True,
        max_length=11,
        verbose_name='شماره موبایل',
        validators=[
            RegexValidator(
                regex=r'^09[0-9]{9}$',
                message='شماره تماس باید یک شماره موبایل معتبر ایرانی باشد (مثلاً 09123456789).',
            ),
            MinLengthValidator(11)
        ]
    )

    class Meta:
        verbose_name = 'کاربر'
        verbose_name_plural = 'کاربران'

    def __str__(self):
        return self.username or self.phone