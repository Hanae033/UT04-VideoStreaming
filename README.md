# UT04-VideoStreaming

Autor



Nombre del alumno: Hanane En Naoumi

Curso: DAW – Desarrollo de Aplicaciones Web

Asignatura: Desarrollo Web en Entorno Cliente (DWEC)

Unidad: UT04 – Estructuras definidas por el usuario en JavaScript



Estructura del proyecto

UT04-VideoStreaming/

│

├── index.html

├── test.js

├── README.md

│

└── src/

&nbsp;   ├── objects/

&nbsp;   │   ├── Person.js

&nbsp;   │   ├── Category.js

&nbsp;   │   ├── Resource.js

&nbsp;   │   ├── Coordinate.js

&nbsp;   │   ├── User.js

&nbsp;   │   ├── Production.js

&nbsp;   │   ├── Movie.js

&nbsp;   │   └── Serie.js

&nbsp;   │

&nbsp;   ├── system/

&nbsp;   │   └── VideoSystem.js

&nbsp;   │

&nbsp;   └── exceptions/

&nbsp;       └── VideoSystemExceptions.js



Objetivo de la práctica



Desarrollar un sistema en JavaScript capaz de:



Gestionar películas y series



Organizar las producciones por categorías



Asignar actores y directores a las producciones



Administrar usuarios del sistema



Realizar búsquedas y filtrados avanzados



Mantener relaciones entre objetos mediante estructuras tipo NoSQL



&nbsp;Diseño y patrones utilizados

&nbsp;Programación Orientada a Objetos



Uso de clases ES6



Encapsulación mediante campos privados



Herencia entre clases (Movie y Serie heredan de Production)



Implementación de una clase abstracta (Production)



Patrón Singleton



El objeto VideoSystem está diseñado para que solo exista una única instancia en toda la aplicación, garantizando un único punto de control del sistema.



VideoSystem.getInstance()



Patrón Flyweight



Se reutilizan objetos previamente creados para evitar duplicados mediante los métodos:



createPerson()



createUser()



createCategory()



createProduction()



Estructura tipo NoSQL



Se emplean estructuras Map y Set para simular una base de datos NoSQL y gestionar relaciones entre:



Categorías y producciones



Directores y producciones



Actores y producciones (incluyendo el papel interpretado)



Esto permite un modelo mixto basado en referencias y datos embebidos.



Funcionalidades implementadas



✔ Gestión de usuarios

✔ Gestión de producciones

✔ Gestión de categorías

✔ Gestión de actores y directores

✔ Asignación y desasignación de relaciones

✔ Uso de iteradores personalizados

✔ Búsqueda avanzada de producciones

✔ Filtrado por categoría

✔ Obtención del reparto de una producción

✔ Sistema completo de test por consola



Test del sistema



Toda la funcionalidad se valida desde el archivo:



test.js





Incluye pruebas de:



Altas de objetos



Asignaciones



Búsquedas



Obtención de reparto



Filtrado de producciones



Los resultados se muestran por consola.



Ejecución del proyecto



Debido al uso de módulos ES6, el proyecto debe ejecutarse desde un servidor local.



✔ Opción recomendada (Visual Studio Code)



Instalar la extensión Live Server



Abrir la carpeta del proyecto



Click derecho sobre index.html



Seleccionar Open with Live Server



Abrir la consola del navegador (F12)



✔ Opción alternativa (Python)

python -m http.server





Después abrir en el navegador:



http://localhost:8000



Control de versiones (Git)



El desarrollo se ha realizado utilizando Git y GitHub, aplicando:



Inicialización del repositorio



Commits progresivos



Subida a repositorio remoto



Ejemplo de flujo de trabajo:



git init

git add .

git commit -m "Estructura base del proyecto"

git commit -m "Implementación del VideoSystem"

git commit -m "Sistema de test y mejoras finales"

git push

