# Simulador de sólidos de revolución — UTS

Proyecto integrador de Cálculo Integral.

[Abrir el simulador](https://camilogranados07.github.io/simulador-solidos-revolucion./)

## Uso

1. Selecciona el método.
2. Arrastra la figura 3D para girarla.
3. Cambia el número de secciones para comparar el volumen exacto y el numérico.
4. Usa la animación para observar la formación del sólido.
5. Abre o descarga la construcción de GeoGebra.

## Resultados

| Método | Función y eje | Volumen exacto | Volumen (cm³) |
|---|---|---|---|
| Discos — Boquilla (Industrial) | r(x) = 2 + x/8, [0,8], X | 152π/3 | 159,174 |
| Arandelas — Camisa (Electromecánica) | R(x) = 4, r(x) = 2 + x/10, [0,10], X | 290π/3 | 303,687 |
| Cascarones — Depósito parabólico (Industrial) | h(x) = x(4 − x), [0,4], Y | 128π/3 | 134,041 |

## Código

- index.html: estructura de la página.
- style.css: diseño.
- app.js: cálculo de volúmenes, error y gráficas Canvas.

La regla del punto medio divide el intervalo en N partes iguales, evalúa el integrando en el centro de cada parte y suma los resultados multiplicados por el ancho. La animación muestra las secciones; los valores numéricos corresponden al sólido completo. Se pueden usar hasta 1000 secciones numéricas; las gráficas muestran como máximo 100 para mantener la fluidez.

## GeoGebra

- [Discos](https://www.geogebra.org/3d/pnjudxkw) · [Archivo editable](Discos-Boquilla.ggb)
- [Arandelas](https://www.geogebra.org/3d/rnxzthcu) · [Archivo editable](Arandelas-Camisa.ggb)
- [Cascarones](https://www.geogebra.org/3d/mehghqrd) · [Archivo editable](Cascarones-Deposito.ggb)

[Informe en PDF](Informe_Calculo_Integral.pdf)

## Videos de sustentación

[Carpeta de videos explicativos en Google Drive](https://drive.google.com/drive/folders/1CpMPrDKg2FA6569spwOzOidwvpS-yiIa?usp=drive_link)

Carpeta destinada a reunir las explicaciones del proyecto.

Para ejecutar localmente, abre index.html. GeoGebra necesita conexión a internet.
