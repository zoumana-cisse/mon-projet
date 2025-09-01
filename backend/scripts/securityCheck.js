#!/usr/bin/env node

/**
 * Script de vérification de sécurité pour Africa Export Platform
 * Vérifie les problèmes de sécurité courants dans le code
 */

const fs = require('fs');
const path = require('path');

console.log('🔒 Vérification de sécurité en cours...\n');

const issues = [];

// Vérifier les fichiers de configuration
function checkConfigFiles() {
  console.log('📋 Vérification des fichiers de configuration...');
  
  // Vérifier .env
  const envPath = path.join(__dirname, '..', '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    
    // Vérifier les mots de passe en dur
    const hardcodedPasswords = envContent.match(/password.*=.*[^_][a-zA-Z0-9]+/gi);
    if (hardcodedPasswords) {
      issues.push({
        severity: 'CRITIQUE',
        file: '.env',
        message: 'Mots de passe en dur détectés',
        details: hardcodedPasswords
      });
    }
    
    // Vérifier les clés API en dur
    const hardcodedKeys = envContent.match(/key.*=.*[a-zA-Z0-9]{20,}/gi);
    if (hardcodedKeys) {
      issues.push({
        severity: 'CRITIQUE',
        file: '.env',
        message: 'Clés API en dur détectées',
        details: hardcodedKeys
      });
    }
  } else {
    console.log('✅ Fichier .env non trouvé (normal pour le développement)');
  }
  
  // Vérifier env.example
  const envExamplePath = path.join(__dirname, '..', 'env.example');
  if (fs.existsSync(envExamplePath)) {
    console.log('✅ Fichier env.example trouvé');
  } else {
    issues.push({
      severity: 'MOYEN',
      file: 'env.example',
      message: 'Fichier env.example manquant'
    });
  }
}

// Vérifier les dépendances
function checkDependencies() {
  console.log('\n📦 Vérification des dépendances...');
  
  const packagePath = path.join(__dirname, '..', 'package.json');
  if (fs.existsSync(packagePath)) {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    
    // Vérifier les dépendances de sécurité
    const securityDeps = ['helmet', 'express-rate-limit', 'bcryptjs', 'jsonwebtoken'];
    const missingDeps = securityDeps.filter(dep => !packageJson.dependencies[dep]);
    
    if (missingDeps.length > 0) {
      issues.push({
        severity: 'ÉLEVÉ',
        file: 'package.json',
        message: 'Dépendances de sécurité manquantes',
        details: missingDeps
      });
    } else {
      console.log('✅ Toutes les dépendances de sécurité sont présentes');
    }
    
    // Vérifier axios
    if (!packageJson.dependencies.axios) {
      issues.push({
        severity: 'MOYEN',
        file: 'package.json',
        message: 'Dépendance axios manquante'
      });
    } else {
      console.log('✅ Axios est présent');
    }
  }
}

// Vérifier les fichiers de code
function checkCodeFiles() {
  console.log('\n💻 Vérification des fichiers de code...');
  
  const codeDirs = [
    path.join(__dirname, '..', 'controllers'),
    path.join(__dirname, '..', 'routes'),
    path.join(__dirname, '..', 'middleware'),
    path.join(__dirname, '..', 'models')
  ];
  
  codeDirs.forEach(dir => {
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter(file => file.endsWith('.js'));
      
      files.forEach(file => {
        const filePath = path.join(dir, file);
        const content = fs.readFileSync(filePath, 'utf8');
        
        // Vérifier les console.log en production
        if (content.includes('console.log') && !content.includes('NODE_ENV')) {
          issues.push({
            severity: 'MOYEN',
            file: `${dir.split('/').pop()}/${file}`,
            message: 'Console.log sans vérification d\'environnement'
          });
        }
        
        // Vérifier les mots de passe en dur
        if (content.match(/password.*=.*['"][^'"]{3,}['"]/)) {
          issues.push({
            severity: 'CRITIQUE',
            file: `${dir.split('/').pop()}/${file}`,
            message: 'Mots de passe en dur dans le code'
          });
        }
        
        // Vérifier les clés API en dur
        if (content.match(/api[_-]?key.*=.*['"][a-zA-Z0-9]{20,}['"]/i)) {
          issues.push({
            severity: 'CRITIQUE',
            file: `${dir.split('/').pop()}/${file}`,
            message: 'Clés API en dur dans le code'
          });
        }
      });
    }
  });
}

// Vérifier la structure des dossiers
function checkDirectoryStructure() {
  console.log('\n📁 Vérification de la structure des dossiers...');
  
  const requiredDirs = [
    'controllers',
    'middleware',
    'models',
    'routes',
    'utils'
  ];
  
  requiredDirs.forEach(dir => {
    const dirPath = path.join(__dirname, '..', dir);
    if (fs.existsSync(dirPath)) {
      console.log(`✅ Dossier ${dir} trouvé`);
    } else {
      issues.push({
        severity: 'MOYEN',
        file: dir,
        message: 'Dossier requis manquant'
      });
    }
  });
}

// Afficher le rapport
function displayReport() {
  console.log('\n📊 RAPPORT DE SÉCURITÉ');
  console.log('='.repeat(50));
  
  if (issues.length === 0) {
    console.log('🎉 Aucun problème de sécurité détecté !');
  } else {
    console.log(`⚠️  ${issues.length} problème(s) de sécurité détecté(s) :\n`);
    
    const bySeverity = {
      'CRITIQUE': [],
      'ÉLEVÉ': [],
      'MOYEN': [],
      'FAIBLE': []
    };
    
    issues.forEach(issue => {
      bySeverity[issue.severity].push(issue);
    });
    
    Object.entries(bySeverity).forEach(([severity, severityIssues]) => {
      if (severityIssues.length > 0) {
        console.log(`\n🔴 ${severity} (${severityIssues.length}) :`);
        severityIssues.forEach(issue => {
          console.log(`  • ${issue.file}: ${issue.message}`);
          if (issue.details) {
            console.log(`    Détails: ${Array.isArray(issue.details) ? issue.details.join(', ') : issue.details}`);
          }
        });
      }
    });
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ Vérification terminée');
}

// Exécuter toutes les vérifications
checkConfigFiles();
checkDependencies();
checkCodeFiles();
checkDirectoryStructure();
displayReport();




