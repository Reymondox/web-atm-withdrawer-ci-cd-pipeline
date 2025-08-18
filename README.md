Cajero Automático con CI/CD
Este es un proyecto de demostración que implementa un pipeline de Integración y Despliegue Continuos (CI/CD) utilizando GitHub Actions para una aplicación web estática simple que simula el retiro de dinero de un cajero automático.

Esta aplicación cuenta con: 
* Una interfaz de usuario simple para ingresar un monto y calcular la cantidad de billetes a dispensar.
* lógica de cálculo se ejecuta completamente en el navegador (JavaScript).
* El pipeline ejecuta pruebas unitarias para validar la lógica del cálculo de billetes.
* La aplicación se despliega automáticamente en GitHub Pages cada vez que se realizan cambios en la rama principal.

PASOS PARA SU USO:
    Clona este repositorio:
        git clone https://github.com/Reymondox/web-atm-withdrawer-ci-cd-pipeline
        cd web-atm-withdrawer-ci-cd-pipeline

    Instala las dependencias de Node.js:
        npm install

    Ejecuta la aplicación localmente:
        npm start

    La aplicación estará disponible en http://localhost:3000.

PASOS PARA EJECUTAR PRUEBAS:
    Para ejecutar las pruebas unitarias localmente, usa el siguiente comando:

        npm test

Pipeline de CI/CD
El pipeline está configurado en el archivo .github/workflows/ci-cd.yml. Se activa automáticamente en cada push a la rama main y consta de dos trabajos:

    * build-and-test:

        Instala las dependencias.

        Ejecuta las pruebas unitarias.

        Si las pruebas fallan, el pipeline se detiene.

    * deploy:

        Solo se ejecuta si build-and-test es exitoso.

        Utiliza la acción JamesIves/github-pages-deploy-action para subir el contenido del directorio public a la rama gh-pages.

        GitHub Pages luego sirve estos archivos en una URL pública.

Instrucciones de Despliegue:
El despliegue es completamente automático gracias al pipeline de GitHub Actions. Una vez que subas los cambios a la rama main, el pipeline se ejecutará.

Para ver el sitio web desplegado, ve a la configuración de tu repositorio en GitHub, a la sección "Pages", y asegúrate de que el origen del despliegue sea la rama gh-pages con el directorio / (root).


Créditos: 
Creado por Reymon Ruiz Reyes
Matrícula 2024-0081

y Elvin Manuel Méndes Espinosa
Matrícula 2024-0104

Instituto Tecnológico de Las Américas,
República Dominicana