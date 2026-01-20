CREATE TABLE users(
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nameUser VARCHAR(80) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    passwordUser VARCHAR(255) NOT NULL
);

CREATE TABLE product(
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    nameProduct VARCHAR(100) NOT NULL,
    dateC VARCHAR(50) NOT NULL,
    dateValid VARCHAR(50) NOT NULL,
    barcode VARCHAR(80) NOT NULL
);


INSERT INTO users(nameUser,email,passwordUser)VALUES("Maria","Maria@exemple.com", "123455")

INSERT INTO product(nameProduct,dateC,dateValid,barcode)VALUES
('Arroz Tipo 1', '2025-01-10', '2026-01-10', '789123456001'),
('Feijão Carioca', '2025-01-12', '2025-10-12', '789123456002'),
('Macarrão Espaguete', '2025-01-15', '2026-01-15', '789123456003'),
('Óleo de Soja', '2025-01-18', '2026-07-18', '789123456004'),
('Açúcar Refinado', '2025-01-20', '2027-01-20', '789123456005');
