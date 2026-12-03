#!/bin/sh
# Render sets $PORT; Apache must listen on it.
P=${PORT:-80}
sed -i "s/Listen 80/Listen $P/" /etc/apache2/ports.conf
sed -i "s/:80>/:$P>/" /etc/apache2/sites-available/000-default.conf
php /var/www/html/seed.php || echo "Seed skipped: check DB_* variables"
exec apache2-foreground
