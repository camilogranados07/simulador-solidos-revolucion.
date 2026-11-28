# Simulador de sólidos de revolución

Proyecto integrador de Cálculo Integral de las Unidades Tecnológicas de Santander. El simulador modela tres situaciones de ingeniería mediante discos, arandelas y cascarones cilíndricos. Permite observar cómo se forma cada sólido y comparar su volumen analítico con una aproximación numérica.

[Abrir el simulador en GitHub Pages](https://camilogranados07.github.io/simulador-solidos-revolucion./)

## Cómo usar el simulador

1. Abre el sitio publicado o abre `index.html` en un navegador.
2. Elige discos, arandelas o cascarones. La aplicación muestra la región 2D, las secciones tridimensionales y el procedimiento analítico.
3. Arrastra el modelo 3D o usa las flechas del teclado para girarlo. Ajusta **Formación del sólido** o pulsa **Animar formación** para ver el avance.
4. Cambia **Número de secciones** para recalcular la aproximación con la regla compuesta del punto medio. El error relativo usa el valor analítico del sólido completo como referencia.
5. Selecciona la construcción de GeoGebra correspondiente al ejercicio. La vista incrustada y los enlaces externos requieren conexión a Internet.

## Modelos y resultados

| Método y caso | Región y eje de giro | Volumen exacto | Volumen aproximado | GeoGebra |
| --- | --- | --- | --- | --- |
| Discos · Capacidad de una boquilla en una línea de producción (Industrial) | Radio r(x) = 2 + x/8, 0 ≤ x ≤ 8, eje X | 152π/3 cm³ | 159,174 cm³ | [Construcción](https://www.geogebra.org/3d/pnjudxkw) |
| Arandelas · Camisa de combustión (Electromecánica) | R(x) = 4 y r(x) = 2 + x/10, 0 ≤ x ≤ 10, eje X | 290π/3 cm³ | 303,687 cm³ | [Construcción](https://www.geogebra.org/3d/rnxzthcu) |
| Cascarones · Depósito industrial de perfil parabólico (Industrial) | Altura h(x) = x(4 − x), 0 ≤ x ≤ 4, eje Y | 128π/3 cm³ | 134,041 cm³ | [Construcción](https://camilogranados07.github.io/simulador-solidos-revolucion./geogebra-cascarones.html) |

La aplicación funciona con HTML, CSS, JavaScript y Canvas. Con **N** secciones de igual ancho, suma el integrando de volumen evaluado en el punto medio de cada sección y multiplicado por su ancho. El sitio está publicado desde la raíz de la rama `main`.

Archivos editables de GeoGebra: [Discos](Discos-Boquilla.ggb), [Arandelas](Arandelas-Camisa.ggb) y [Cascarones](Cascarones-Deposito.ggb).

## Informe

[Informe en PDF con las soluciones, las evidencias y los datos de acceso](Informe_Calculo_Integral.pdf).
