const {v4: uuidV4} = require('uuid');

class Ticket {
  constructor( number ){
    this.id = uuidV4();
    this.numero = number;
    this.escritorio = null;
    this.agente = null;
  }

  
}

module.exports = Ticket;