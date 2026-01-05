const nodemailer = require('nodemailer');

exports.sendContactEmail = async (req, res) => {
    const { nom, email, objet, message } = req.body;
    const artisanEmail = req.params.email; // ou récupéré depuis base

    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });

    try {
        await transporter.sendMail({
            from: email,
            to: artisanEmail,
            subject: objet,
            text: message
        });
        res.json({ message: "Email envoyé avec succès !" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
