// Adaptación: SUMA por query params (Node puro, OOP, JSON), manteniendo tus rutas previas.

const { createServer } = require('node:http');
const { URL } = require('node:url');


class WebServer {
  constructor(hostname, port) {
    // variables del servidor
    this.hostname = hostname;
    this.port = port;

    // respuestas por defecto (para endpoints de texto plano que ya tenías)
    this.codeOK = 200;
    this.errorCode = 400;
    this.contentType = 'Content-Type';
    this.Type = 'text/plain';

    // inicialización del servidor
    this.server = createServer((req, res) => {
      // ====== CORS básico + preflight ======
      res.setHeader('Access-Control-Allow-Origin', '*'); // en prod, usar whitelist
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

      // Logs originales
      let endpointRecibido = req.url;
     

        // Respuesta estándar
        res.statusCode = 200;



      switch (endpointRecibido) {
        case '/':
          res.write('Hola Mundoooooooo');
          break;
        case '/hola':
          res.write('Este es un saludo diferente a hola mundo');
          break;
        case '/didier':
          res.write('Bienvenido didier');
          break;
        case '/consulta':
          {
            const mensaje = `Se hizo una consulta por query params, y los parametros recibidos fueron Nombre: ${elNombre}, Apelllido: ${elApellido}, y Cedula: ${laCedula}`;
            res.write(mensaje);
          }
          break;
        case '/consulta/sql/id/':
          res.write('Vamos a la base de datos SQL usando el enpoint /consulta/sql/id/ ...');
          break;
        case '/consulta/sql/nombre/':
          res.write('Vamos a la base de datos');
          break;
        case '/consulta/nosql':
          res.write('Vamos a la base de datos');
          break;
        case '/borrar':
          res.write('Eliminamos de la base de datos');
          break;
        default:
          res.statusCode = this.errorCode;
          let mensaje= `Endpoint incorrecto para consulta por Query Params. \n Intente nuevamente con http://127.0.0.1:3000/consulta?nombre=elfar&apellido=morantes&cedula=808080\n `;
          mensaje+= `Tambien puede intentar http://127.0.0.1:3000/suma?dato1=5&dato2=6 \n`;
        mensaje+= `O algunos endpoint mas sencillos como /hola /didier o /borrar \n`;
          res.write(mensaje);
          break;
      }

      res.end();
    });
  } // fin constructor

  iniciarServidor() {
    this.server.listen(this.port, this.hostname, () => {
      console.log(`Servidor corriendo en  http://${this.hostname}:${this.port}/`);
      console.log(`Endpoint de suma (query) disponible: GET http://${this.hostname}:${this.port}/suma?dato1=5&dato2=6`);
      console.log(`También puedes usar alias: GET http://${this.hostname}:${this.port}/suma?a=5&b=6`);
    });
  }
}

// Instancia y arranque
// CONFIGURACION PARA 
// Escucha en process.env.PORT en 0.0.0.0:
// Render exige que el servicio se vincule al puerto y host anteriores para enrutar trafico.
const direccion = '0.0.0.0';
const puerto = process.env.PORT || 3002;

// const direccion = '127.0.0.1';
// const puerto = 3002;

const miWebServer = new WebServer(direccion , puerto);
miWebServer.iniciarServidor();
