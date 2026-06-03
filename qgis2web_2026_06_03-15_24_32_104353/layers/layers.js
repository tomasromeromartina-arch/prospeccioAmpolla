var wms_layers = [];

var lyr_Ortofotocolorvigente_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://geoserveis.icgc.cat/servei/catalunya/orto-territorial/wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ortofoto_color_vigent",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Ortofoto color vigente',
                            popuplayertitle: 'Ortofoto color vigente',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Ortofotocolorvigente_0, 0]);
var format_mbitAprox_1 = new ol.format.GeoJSON();
var features_mbitAprox_1 = format_mbitAprox_1.readFeatures(json_mbitAprox_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mbitAprox_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mbitAprox_1.addFeatures(features_mbitAprox_1);
var lyr_mbitAprox_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mbitAprox_1, 
                style: style_mbitAprox_1,
                popuplayertitle: 'Àmbit Aprox',
                interactive: true,
                title: '<img src="styles/legend/mbitAprox_1.png" /> Àmbit Aprox'
            });
var format_Hechobuffer_2 = new ol.format.GeoJSON();
var features_Hechobuffer_2 = format_Hechobuffer_2.readFeatures(json_Hechobuffer_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hechobuffer_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hechobuffer_2.addFeatures(features_Hechobuffer_2);
var lyr_Hechobuffer_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hechobuffer_2, 
                style: style_Hechobuffer_2,
                popuplayertitle: 'Hecho buffer',
                interactive: true,
                title: '<img src="styles/legend/Hechobuffer_2.png" /> Hecho buffer'
            });
var format_Zanja_3 = new ol.format.GeoJSON();
var features_Zanja_3 = format_Zanja_3.readFeatures(json_Zanja_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zanja_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zanja_3.addFeatures(features_Zanja_3);
var lyr_Zanja_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zanja_3, 
                style: style_Zanja_3,
                popuplayertitle: 'Zanja',
                interactive: true,
                title: '<img src="styles/legend/Zanja_3.png" /> Zanja'
            });
var format_Punts_4 = new ol.format.GeoJSON();
var features_Punts_4 = format_Punts_4.readFeatures(json_Punts_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Punts_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Punts_4.addFeatures(features_Punts_4);
var lyr_Punts_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Punts_4, 
                style: style_Punts_4,
                popuplayertitle: 'Punts',
                interactive: true,
                title: '<img src="styles/legend/Punts_4.png" /> Punts'
            });
var format_Accessos_5 = new ol.format.GeoJSON();
var features_Accessos_5 = format_Accessos_5.readFeatures(json_Accessos_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Accessos_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Accessos_5.addFeatures(features_Accessos_5);
var lyr_Accessos_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Accessos_5, 
                style: style_Accessos_5,
                popuplayertitle: 'Accessos',
                interactive: true,
                title: '<img src="styles/legend/Accessos_5.png" /> Accessos'
            });
var group_Mapasdefondo = new ol.layer.Group({
                                layers: [lyr_Ortofotocolorvigente_0,],
                                fold: 'open',
                                title: 'Mapas de fondo'});

lyr_Ortofotocolorvigente_0.setVisible(true);lyr_mbitAprox_1.setVisible(true);lyr_Hechobuffer_2.setVisible(true);lyr_Zanja_3.setVisible(true);lyr_Punts_4.setVisible(true);lyr_Accessos_5.setVisible(true);
var layersList = [group_Mapasdefondo,lyr_mbitAprox_1,lyr_Hechobuffer_2,lyr_Zanja_3,lyr_Punts_4,lyr_Accessos_5];
lyr_mbitAprox_1.set('fieldAliases', {'id': 'id', });
lyr_Hechobuffer_2.set('fieldAliases', {'id': 'id', });
lyr_Zanja_3.set('fieldAliases', {'id': 'id', });
lyr_Punts_4.set('fieldAliases', {'id': 'id', 'Accessos': 'Accessos', 'Fotos': 'Fotos', });
lyr_Accessos_5.set('fieldAliases', {'id': 'id', });
lyr_mbitAprox_1.set('fieldImages', {'id': '', });
lyr_Hechobuffer_2.set('fieldImages', {'id': '', });
lyr_Zanja_3.set('fieldImages', {'id': '', });
lyr_Punts_4.set('fieldImages', {'id': '', 'Accessos': '', 'Fotos': '', });
lyr_Accessos_5.set('fieldImages', {'id': '', });
lyr_mbitAprox_1.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_Hechobuffer_2.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_Zanja_3.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_Punts_4.set('fieldLabels', {'id': 'inline label - always visible', 'Accessos': 'inline label - always visible', 'Fotos': 'inline label - always visible', });
lyr_Accessos_5.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_Accessos_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});