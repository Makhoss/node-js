const nodemailer = require('nodemailer');

// Crée le transporteur
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'tonemail@gmail.com',
        pass: 'tonmotdepasse' // Pour Gmail, tu devras créer un mot de passe "App"
    }
});

// Options de l'email
const mailOptions = {
    from: 'tonemail@gmail.com',
    to: 'destinataire@gmail.com',
    subject: 'Test Node.js Email',
    text: 'Bonjour, ceci est un test d’envoi d’email avec Node.js'
};

// Envoi de l’email
transporter.sendMail(mailOptions, function(error, info){
    if (error) {
        console.log(error);
    } else {
        console.log('Email envoyé : ' + info.response);
    }
});
