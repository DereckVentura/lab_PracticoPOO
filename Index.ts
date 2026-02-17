/*EJERCICIO 1 Codifique un Ejercicio donde el objeto necesite 5 atributos como: nombre,
apellido, teléfono, correo, codIdentificacion*/

class Usuario {
  nombre: string; 
  apellido: string;
  telefono: string;
  correo: string;
  private codIdentification: string; 
  
  constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentification: string){
    this.nombre = nombre;
    this.apellido = apellido;
    this.telefono = telefono;
    this.correo = correo;
    this.codIdentification = codIdentification;
}}

const usuario1 = new Usuario("Juan", "Perez", "7817-7839", "juan.perez@example.com", "ID001");
console.log(usuario1); 

const usuario2 = new Usuario("Dereck", "Ventura", "6073-8001", "dereckventua@gmail.com", "ID002")
console.log(usuario2);

/*EJERCICIO 2 Codifique un Ejercicio donde se evalué el precio a pagar por un producto, los
atributos pueden ser a su criterio, tomar en cuenta que se debe de manejar un
parámetro descuento que seria un porcentaje, el parámetro se debe de enviar en la
función no debe de inicializarse con el objeto. 

****Cantidad de producto: cantidad*****
****Precio: $Precio******
****Descuento: $descuento****
****Iva: $iva****
****Total a pagar*******/

class producto {
  cantidad: number;
  nombre: string;
  precio: number;
  Iva: number = 0.13;
 
  constructor(nombre: string, precio: number, cantidad: number = 5, iva: number = 0.13){
  {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
    this.Iva = iva;
  }
}}

function precioFinal(producto: producto, descuento: number): number {
  const precioSinDescuento = producto.precio * producto.cantidad;
  const descuentoAplicado = precioSinDescuento * (descuento / 100);
  const precioConDescuento = precioSinDescuento - descuentoAplicado;
  const ivaAplicado = precioConDescuento * producto.Iva;
  const totalPagar = precioConDescuento + ivaAplicado;
  return totalPagar;
}

const producto1 = new producto("Laptop", 1000, 2);
const descuento = 20;
const totalPagar = precioFinal(producto1, descuento);
console.log(`Cantidad de producto: ${producto1.cantidad}`);
console.log(`Precio:$${producto1.precio}`);
console.log(`Descuento: ${descuento}%`);
console.log(`Iva: $${(producto1.precio * producto1.cantidad - (producto1.precio * producto1.cantidad * (descuento / 100))) * producto1.Iva}`);
console.log(`Total a pagar: $${totalPagar}`); 


/*EJERCICIO 3 Codifique un Ejercicio en el cual se pueda verificar la edad de una persona
utilizando solamente la fecha de nacimiento, y calcular su estado por medio de la
edad, si es 0 a 2 años = bebe , mayor de 2 a 10 es niño/niña, mayor de 10 a 14 = pre
adolescente, mayor de 14 a 17 = adolescente, mayor e igual a 18 a 30= joven, mayor de
30 a 50 = adulto, de 50 en adelante = adulto mayor.*/

class Persona {
  nombre: string;
  fechaNacimiento: Date;
  constructor(nombre: string, fechaNacimiento: Date){
    this.nombre = nombre;
    this.fechaNacimiento = fechaNacimiento;
  }

  calcularEdad(): number {
    const hoy = new Date ();
    let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - this.fechaNacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < this.fechaNacimiento.getDate())) {
      edad--;
    }
    return edad;
  }
}

function estadoPersona(persona: Persona): string {
  const edad = persona.calcularEdad();
  if (edad >= 0 && edad <= 2) {
    return "Bebe";
}
  else if (edad > 2 && edad <= 10) {
    return "Niño/Niña";
  }
  else if (edad > 10 && edad <= 14) {

    return "Pre Adolescente";
  }
  else if (edad > 14 && edad <= 17) {
    return "Adolescente";
  }
  else if (edad >= 18 && edad <= 30) {
    return "Joven";
  } 
  else if (edad > 30 && edad <= 50) {
    return "Adulto";
  }
  else {
    return "Adulto Mayor";
  }
}


const persona1 = new Persona("Maria", new Date(1990, 5, 15));
console.log(`La edad de ${persona1.nombre} es: ${persona1.calcularEdad()} años`);
console.log(`El estado de ${persona1.nombre} es: ${estadoPersona(persona1)}`);


