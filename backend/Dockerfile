FROM php:8.2-apache
RUN apt-get update && apt-get install -y libpq-dev && docker-php-ext-install pdo pdo_mysql pdo_pgsql \
 && a2enmod rewrite && rm -rf /var/lib/apt/lists/*
COPY . /var/www/html/
RUN sed -i 's#/var/www/html#/var/www/html/public#g' /etc/apache2/sites-available/000-default.conf \
 && printf '<Directory /var/www/html/public>\nAllowOverride All\nRequire all granted\n</Directory>\n' > /etc/apache2/conf-available/app.conf && a2enconf app \
 && printf 'upload_max_filesize=10M\npost_max_size=12M\n' > /usr/local/etc/php/conf.d/up.ini \
 && chmod +x /var/www/html/start.sh
CMD ["/var/www/html/start.sh"]
