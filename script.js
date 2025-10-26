// PayPal Buttons
document.querySelectorAll('.paypal-button').forEach(button => {
  const name = button.dataset.name;
  const price = button.dataset.price;

  paypal.Buttons({
    createOrder: function(data, actions) {
      return actions.order.create({
        purchase_units: [{
          description: name,
          amount: { currency_code: 'EUR', value: price },
          payee: { email_address: "scubastoreuse@gmail.com" }
        }]
      });
    },
    onApprove: function(data, actions) {
      return actions.order.capture().then(function(details) {
        alert('Pago realizado con éxito, gracias ' + details.payer.name.given_name + '!');
      });
    }
  }).render(button);
});

// Contact form alert
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Mensaje enviado, gracias!');
});


