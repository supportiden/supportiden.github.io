# Iden NFC — prototipo de cobro

Prototipo móvil que se abrirá al acercar un teléfono al chip NFC.

## Configuración del piloto

- Emprendimiento: Iden
- Servicio: soluciones con chips NFC
- Medio de pago: Yape
- Cuenta: 999 085 998
- Titular visible: Aldo Samuel Mamani Ccama
- Monto: variable, con S/ 50 como valor inicial
- Rango configurado para la demostración: S/ 1 a S/ 500
- Comprobantes: no incluidos

## Cómo probarlo

Abra `index.html` en un navegador. El prototipo permite seleccionar el monto, ver el QR, copiar el número de Yape y simular la espera de confirmación.

## Para convertirlo en un servicio real

1. Publicar la página bajo HTTPS.
2. Grabar en cada chip NFC una URL única, por ejemplo `https://paga.iden.pe/n/001`.
3. Crear un servidor que registre pedidos y comercios.
4. Contratar una integración de pago autorizada que entregue confirmaciones mediante webhooks.
5. Cambiar el estado del pedido únicamente cuando el servidor reciba una confirmación válida.

Una cuenta personal de Yape y su QR no ofrecen por sí solos una API pública para confirmar pagos desde esta página. El botón “Ya realicé el pago” solo representa el flujo de la interfaz.
