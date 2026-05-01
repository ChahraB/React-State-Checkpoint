import React, { Component } from 'react';

class App extends Component {
  // ============================================================
  // ÉTAPE 1 : CONSTRUCTEUR → Initialisation de l'état
  // ============================================================
  constructor(props) {
    super(props); 
    this.state = {
      Personne: {
        fullName: "Ada Lovelace",
        bio: "Première programmeuse de l'histoire, pionnière de l'informatique",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
        profession: "Mathématicienne et écrivaine"
      },
      montre: false,        // Booléen pour afficher/masquer le profil
      tempsEcoule: 0        // Compteur de secondes depuis le montage
    };
  }

  // ============================================================
  // ÉTAPE 2 : CYCLE DE VIE → componentDidMount
  // ============================================================
  
  componentDidMount() {
    console.log("Composant monté !");
    
    // setInterval exécute une fonction toutes les X millisecondes
    this.intervalID = setInterval(() => {
      this.setState(prevState => ({
        tempsEcoule: prevState.tempsEcoule + 1
      }));
    }, 1000); // 1000ms = 1 seconde
  }

  // ============================================================
  // ÉTAPE 3 : CYCLE DE VIE → componentWillUnmount
  // ============================================================
  
  componentWillUnmount() {
    console.log("Composant démonté !");
    clearInterval(this.intervalID);
  }

  // ============================================================
  // ÉTAPE 4 : MÉTHODE PERSONNALISÉE → Toggle
  // ============================================================
   toggleProfil = () => {
    this.setState(prevState => ({
      montre: !prevState.montre  // Inverse la valeur booléenne
    }));
  };

  // ============================================================
  // ÉTAPE 5 : RENDU
  // ============================================================
  render() {
    const { Personne, montre, tempsEcoule } = this.state;

    return (
      <div style={{ padding: '20px', fontFamily: 'Arial' }}>
        <h1>Mon Premier Composant Classe </h1>
        
        {/* Bouton Toggle */}
        <button 
          onClick={this.toggleProfil}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: montre ? '#ff6b6b' : '#51cf66',
            color: 'white',
            border: 'none',
            borderRadius: '5px'
          }}
        >
          {montre ? 'Masquer le profil' : 'Afficher le profil'}
        </button>

        {/* CONDITIONNEL : Affiche le profil SEULEMENT si montre === true */}
        {montre && (
          <div style={{ 
            marginTop: '20px', 
            padding: '20px', 
            border: '2px solid #339af0',
            borderRadius: '10px',
            maxWidth: '400px'
          }}>
            <img 
              src={Personne.imgSrc} 
              alt={Personne.fullName}
              style={{ width: '150px', borderRadius: '50%' }}
            />
            <h2>{Personne.fullName}</h2>
            <h3 style={{ color: '#666' }}>{Personne.profession}</h3>
            <p>{Personne.bio}</p>
          </div>
        )}

        {/* Affichage du temps écoulé */}
        <div style={{ marginTop: '20px', color: '#666' }}>
           Temps écoulé depuis le montage : <strong>{tempsEcoule} secondes</strong>
        </div>
      </div>
    );
  }
}

export default App;