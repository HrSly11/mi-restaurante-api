USE `restaurantedelivery`;

CREATE TABLE IF NOT EXISTS `restaurantedelivery`.`usuarios` (
  `id_usuario` INT NOT NULL AUTO_INCREMENT,
  `nombre`     VARCHAR(80) NOT NULL,
  `email`      VARCHAR(150) NOT NULL,
  `password`   VARCHAR(100) NOT NULL,
  `rol`        VARCHAR(20) NOT NULL DEFAULT 'user',
  `activo`     TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_usuario`),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC))
ENGINE = InnoDB
DEFAULT CHARACTER SET = utf8mb4;

INSERT INTO `restaurantedelivery`.`usuarios` (`nombre`, `email`, `password`, `rol`) VALUES
  ('Admin Restaurante', 'admin@restaurante.pe', '12345', 'admin'),
  ('Usuario Normal',    'user@restaurante.pe',  '12345', 'user');
