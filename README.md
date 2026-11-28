# Simulador de sólidos de revolución — UTS
Proyecto integrador de Cálculo Integral. Aplicación estática HTML, CSS y JavaScript, sin autenticación ni instalación de dependencias.

## Uso
Abrir `index.html` en el navegador. Seleccionar discos, arandelas o cascarones. El deslizador cambia el número de secciones de la aproximación por puntos medios. El segundo deslizador y la animación muestran la formación parcial del sólido; los resultados numéricos siempre corresponden al sólido completo. Arrastrar la vista 3D para rotar. Las imágenes se dibujan mediante Canvas con proyección tridimensional y secciones discretas. Los enlaces originales de GeoGebra se incluyen aparte; confirmar su correspondencia con cada método. La carga incrustada requiere Internet; si falla, usar el enlace directo.

## Matemáticas
- Discos: π∫₀⁸(2+x/8)² dx = 152π/3 cm³.
- Arandelas: π∫₀¹⁰[16−(2+x/10)²] dx = 290π/3 cm³.
- Cascarones: 2π∫₀⁶ x(8−4x/3) dx = 96π cm³.
La aproximación numérica se calcula de manera independiente mediante la suma de puntos medios: Δx Σ F((i+1/2)Δx), con F igual al integrando completo de cada método. El error relativo se compara con el valor analítico. El modelo de cascarones evita despejar la función original, pero su ventaja frente a discos es limitada.

## Publicación en GitHub Pages
1. Crear un repositorio público nuevo en https://github.com/new llamado `simulador-solidos-revolucion`.
2. Subir index.html, style.css, app.js y README.md a la raíz del repositorio (Add file > Upload files > Commit changes).
3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. Abrir la URL que GitHub muestra en Pages y comprobar los tres métodos.
5. Copiar al informe las URLs reales del repositorio y de Pages. Tomar capturas y grabar el video de 8–10 minutos con los cuatro integrantes.

## Pendientes del equipo
Nombres de los cuatro integrantes, confirmar orden y funcionamiento de los tres enlaces GeoGebra, comprobar la aplicación publicada, capturas reales y enlace del video. No se incluyen evidencias inventadas ni archivos GGB que no se han podido recuperar.
