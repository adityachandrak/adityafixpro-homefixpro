# HomeFixPro Database

This folder contains the MySQL database schema and safe demo seed data.

## Files

- `schema.sql` - database tables and structure only
- `seed-demo-data.sql` - safe demo records for testing

## Local import

```bash
mysql -u root -p homefixpro < schema.sql
mysql -u root -p homefixpro < seed-demo-data.sql
```

## AWS RDS import

```bash
mysql -h <RDS_ENDPOINT> -u <DB_USER> -p homefixpro < schema.sql
```

Do not commit real customer data, production backups, or database passwords.
