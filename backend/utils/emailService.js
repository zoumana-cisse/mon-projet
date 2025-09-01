const nodemailer = require('nodemailer');

// Configuration du transporteur email
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Templates d'emails
const emailTemplates = {
  emailVerification: (data) => ({
    subject: 'Vérifiez votre compte - Africa Export Platform',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Vérification de compte</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🌍 Africa Export Platform</h1>
            <p>Vérification de votre compte</p>
          </div>
          <div class="content">
            <h2>Bonjour ${data.firstName},</h2>
            <p>Merci de vous être inscrit sur Africa Export Platform !</p>
            <p>Pour activer votre compte et commencer à utiliser notre plateforme, veuillez cliquer sur le bouton ci-dessous :</p>
            <div style="text-align: center;">
              <a href="${data.verificationUrl}" class="button">Vérifier mon compte</a>
            </div>
            <p>Si le bouton ne fonctionne pas, copiez et collez ce lien dans votre navigateur :</p>
            <p style="word-break: break-all; color: #667eea;">${data.verificationUrl}</p>
            <p>Ce lien expirera dans 24 heures.</p>
            <p>Cordialement,<br>L'équipe Africa Export Platform</p>
          </div>
          <div class="footer">
            <p>Si vous n'avez pas créé de compte, ignorez cet email.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  passwordReset: (data) => ({
    subject: 'Réinitialisation de mot de passe - Africa Export Platform',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Réinitialisation de mot de passe</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🌍 Africa Export Platform</h1>
            <p>Réinitialisation de mot de passe</p>
          </div>
          <div class="content">
            <h2>Bonjour ${data.firstName},</h2>
            <p>Vous avez demandé la réinitialisation de votre mot de passe.</p>
            <p>Cliquez sur le bouton ci-dessous pour créer un nouveau mot de passe :</p>
            <div style="text-align: center;">
              <a href="${data.resetUrl}" class="button">Réinitialiser mon mot de passe</a>
            </div>
            <p>Si le bouton ne fonctionne pas, copiez et collez ce lien dans votre navigateur :</p>
            <p style="word-break: break-all; color: #667eea;">${data.resetUrl}</p>
            <p>Ce lien expirera dans 1 heure.</p>
            <p>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
            <p>Cordialement,<br>L'équipe Africa Export Platform</p>
          </div>
          <div class="footer">
            <p>Pour votre sécurité, ne partagez jamais ce lien.</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  orderConfirmation: (data) => ({
    subject: `Confirmation de commande #${data.orderNumber} - Africa Export Platform`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Confirmation de commande</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .order-details { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🌍 Africa Export Platform</h1>
            <p>Confirmation de commande</p>
          </div>
          <div class="content">
            <h2>Bonjour ${data.firstName},</h2>
            <p>Votre commande a été confirmée avec succès !</p>
            <div class="order-details">
              <h3>Détails de la commande</h3>
              <p><strong>Numéro de commande :</strong> ${data.orderNumber}</p>
              <p><strong>Date :</strong> ${data.orderDate}</p>
              <p><strong>Montant total :</strong> ${data.totalAmount} ${data.currency}</p>
              <p><strong>Statut :</strong> ${data.status}</p>
            </div>
            <p>Nous vous tiendrons informé de l'avancement de votre commande.</p>
            <p>Cordialement,<br>L'équipe Africa Export Platform</p>
          </div>
          <div class="footer">
            <p>Merci de votre confiance !</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  orderStatusUpdate: (data) => ({
    subject: `Mise à jour de commande #${data.orderNumber} - Africa Export Platform`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Mise à jour de commande</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .status-update { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🌍 Africa Export Platform</h1>
            <p>Mise à jour de commande</p>
          </div>
          <div class="content">
            <h2>Bonjour ${data.firstName},</h2>
            <p>Le statut de votre commande a été mis à jour.</p>
            <div class="status-update">
              <h3>Détails de la mise à jour</h3>
              <p><strong>Numéro de commande :</strong> ${data.orderNumber}</p>
              <p><strong>Nouveau statut :</strong> ${data.newStatus}</p>
              <p><strong>Date de mise à jour :</strong> ${data.updateDate}</p>
              ${data.message ? `<p><strong>Message :</strong> ${data.message}</p>` : ''}
            </div>
            <p>Cordialement,<br>L'équipe Africa Export Platform</p>
          </div>
          <div class="footer">
            <p>Merci de votre patience !</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  contactForm: (data) => ({
    subject: 'Nouveau message de contact - Africa Export Platform',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Nouveau message de contact</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .message-details { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🌍 Africa Export Platform</h1>
            <p>Nouveau message de contact</p>
          </div>
          <div class="content">
            <h2>Nouveau message reçu</h2>
            <div class="message-details">
              <h3>Détails du message</h3>
              <p><strong>Nom :</strong> ${data.name}</p>
              <p><strong>Email :</strong> ${data.email}</p>
              <p><strong>Sujet :</strong> ${data.subject}</p>
              <p><strong>Message :</strong></p>
              <p style="white-space: pre-wrap;">${data.message}</p>
            </div>
            <p>Merci de répondre à ce message dans les plus brefs délais.</p>
          </div>
          <div class="footer">
            <p>Message automatique - Africa Export Platform</p>
          </div>
        </div>
      </body>
      </html>
    `
  })
};

/**
 * Envoyer un email
 * @param {Object} options - Options d'envoi
 * @param {string} options.to - Destinataire
 * @param {string} options.subject - Sujet
 * @param {string} options.template - Template à utiliser
 * @param {Object} options.data - Données pour le template
 * @param {string} options.html - HTML personnalisé (optionnel)
 */
const sendEmail = async (options) => {
  try {
    let emailContent;

    if (options.template && emailTemplates[options.template]) {
      emailContent = emailTemplates[options.template](options.data);
    } else if (options.html) {
      emailContent = {
        subject: options.subject,
        html: options.html
      };
    } else {
      throw new Error('Template ou HTML requis');
    }

    const mailOptions = {
      from: `"Africa Export Platform" <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: emailContent.subject,
      html: emailContent.html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email envoyé:', info.messageId);
    return info;

  } catch (error) {
    console.error('Erreur lors de l\'envoi d\'email:', error);
    throw error;
  }
};

/**
 * Envoyer un email de vérification
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendVerificationEmail = async (to, data) => {
  return await sendEmail({
    to,
    template: 'emailVerification',
    data
  });
};

/**
 * Envoyer un email de réinitialisation de mot de passe
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendPasswordResetEmail = async (to, data) => {
  return await sendEmail({
    to,
    template: 'passwordReset',
    data
  });
};

/**
 * Envoyer un email de confirmation de commande
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendOrderConfirmationEmail = async (to, data) => {
  return await sendEmail({
    to,
    template: 'orderConfirmation',
    data
  });
};

/**
 * Envoyer un email de mise à jour de statut de commande
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendOrderStatusUpdateEmail = async (to, data) => {
  return await sendEmail({
    to,
    template: 'orderStatusUpdate',
    data
  });
};

/**
 * Envoyer un email de contact
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendContactEmail = async (to, data) => {
  return await sendEmail({
    to,
    template: 'contactForm',
    data
  });
};

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusUpdateEmail,
  sendContactEmail
}; 