const nodemailer = require('nodemailer');

// Configuration du transporteur email
let transporter;

// Configuration du transporteur email - FORCER LE MODE DÉVELOPPEMENT
console.log('⚠️  Mode développement forcé - Emails simulés');
transporter = null;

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
    `,
  }),

  passwordReset: (data) => ({
    subject: '🔐 Réinitialisation de mot de passe - Africa Export Platform',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Réinitialisation de mot de passe</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f8fafc; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 40px 30px; text-align: center; border-radius: 12px 12px 0 0; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .content { background: white; padding: 40px 30px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          .button { display: inline-block; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; margin: 24px 0; font-weight: 600; box-shadow: 0 4px 6px rgba(16, 185, 129, 0.3); transition: all 0.3s ease; }
          .button:hover { transform: translateY(-2px); box-shadow: 0 6px 12px rgba(16, 185, 129, 0.4); }
          .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
          .security-notice { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 16px; margin: 20px 0; }
          .link-fallback { background: #f3f4f6; border: 1px solid #d1d5db; border-radius: 6px; padding: 12px; margin: 16px 0; word-break: break-all; font-family: monospace; font-size: 12px; color: #374151; }
          .icon { font-size: 24px; margin-bottom: 16px; }
          h1 { margin: 0; font-size: 28px; font-weight: 700; }
          h2 { color: #1f2937; margin: 0 0 16px 0; font-size: 24px; }
          p { margin: 16px 0; color: #4b5563; }
          .expiry { color: #dc2626; font-weight: 600; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="icon">🔐</div>
            <h1>Africa Export Platform</h1>
            <p style="margin: 8px 0 0 0; font-size: 16px; opacity: 0.9;">Réinitialisation de mot de passe</p>
          </div>
          <div class="content">
            <h2>Bonjour ${data.firstName},</h2>
            <p>Vous avez demandé la réinitialisation de votre mot de passe pour votre compte Africa Export Platform.</p>
            <p>Pour créer un nouveau mot de passe sécurisé, cliquez sur le bouton ci-dessous :</p>
            
            <div style="text-align: center;">
              <a href="${data.resetUrl}" class="button">🔑 Réinitialiser mon mot de passe</a>
            </div>
            
            <div class="security-notice">
              <p style="margin: 0; color: #92400e; font-weight: 600;">⚠️ Important :</p>
              <p style="margin: 8px 0 0 0; color: #92400e;">Ce lien est sécurisé et personnel. Ne le partagez avec personne.</p>
            </div>
            
            <p>Si le bouton ne fonctionne pas, copiez et collez ce lien dans votre navigateur :</p>
            <div class="link-fallback">${data.resetUrl}</div>
            
            <p><span class="expiry">⏰ Ce lien expirera dans 1 heure</span> pour votre sécurité.</p>
            <p>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email. Votre compte reste sécurisé.</p>
            
            <p style="margin-top: 32px;">Cordialement,<br><strong>L'équipe Africa Export Platform</strong></p>
          </div>
          <div class="footer">
            <p>🌍 Connectons l'Afrique au monde • <a href="mailto:support@africa-export.com" style="color: #10b981;">support@africa-export.com</a></p>
            <p style="font-size: 12px; color: #9ca3af;">Cet email a été envoyé automatiquement, merci de ne pas y répondre.</p>
          </div>
        </div>
      </body>
      </html>
    `,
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
    `,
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
    `,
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
    `,
  }),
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
        html: options.html,
      };
    } else {
      throw new Error('Template ou HTML requis');
    }

    const mailOptions = {
      from: process.env.EMAIL_USER 
        ? `"Africa Export Platform" <${process.env.EMAIL_USER}>`
        : '"Africa Export Platform" <noreply@africa-export.com>',
      to: options.to,
      subject: emailContent.subject,
      html: emailContent.html,
    };

    // En mode développement, simuler l'envoi d'email
    if (!transporter) {
      console.log('📧 [MODE DÉVELOPPEMENT] Email simulé:');
      console.log('   Destinataire:', options.to);
      console.log('   Sujet:', emailContent.subject);
      console.log('   URL de réinitialisation:', options.data?.resetUrl || 'N/A');
      return { messageId: 'dev-' + Date.now() };
    }

    const info = await transporter.sendMail(mailOptions);
    console.log('Email envoyé:', info.messageId);
    return info;
  } catch (error) {
    console.error('Erreur lors de l\'envoi d\'email:', error);
    
    // En mode développement, ne pas faire échouer la requête
    if (!transporter) {
      console.log('📧 [MODE DÉVELOPPEMENT] Email simulé malgré l\'erreur');
      return { messageId: 'dev-error-' + Date.now() };
    }
    
    throw error;
  }
};

/**
 * Envoyer un email de vérification
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendVerificationEmail = async (to, data) => await sendEmail({
  to,
  template: 'emailVerification',
  data,
});

/**
 * Envoyer un email de réinitialisation de mot de passe
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendPasswordResetEmail = async (to, data) => await sendEmail({
  to,
  template: 'passwordReset',
  data,
});

/**
 * Envoyer un email de confirmation de commande
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendOrderConfirmationEmail = async (to, data) => await sendEmail({
  to,
  template: 'orderConfirmation',
  data,
});

/**
 * Envoyer un email de mise à jour de statut de commande
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendOrderStatusUpdateEmail = async (to, data) => await sendEmail({
  to,
  template: 'orderStatusUpdate',
  data,
});

/**
 * Envoyer un email de contact
 * @param {string} to - Email du destinataire
 * @param {Object} data - Données pour le template
 */
const sendContactEmail = async (to, data) => await sendEmail({
  to,
  template: 'contactForm',
  data,
});

module.exports = {
  sendEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusUpdateEmail,
  sendContactEmail,
};
