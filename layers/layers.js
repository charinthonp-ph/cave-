var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_thailandcaveThaicavesAugust2025_1 = new ol.format.GeoJSON();
var features_thailandcaveThaicavesAugust2025_1 = format_thailandcaveThaicavesAugust2025_1.readFeatures(json_thailandcaveThaicavesAugust2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_thailandcaveThaicavesAugust2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_thailandcaveThaicavesAugust2025_1.addFeatures(features_thailandcaveThaicavesAugust2025_1);
var lyr_thailandcaveThaicavesAugust2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_thailandcaveThaicavesAugust2025_1, 
                style: style_thailandcaveThaicavesAugust2025_1,
                popuplayertitle: 'thailand-cave Thai caves August 2025',
                interactive: true,
                title: '<img src="styles/legend/thailandcaveThaicavesAugust2025_1.png" /> thailand-cave Thai caves August 2025'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_thailandcaveThaicavesAugust2025_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_thailandcaveThaicavesAugust2025_1];
lyr_thailandcaveThaicavesAugust2025_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_thailandcaveThaicavesAugust2025_1.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_thailandcaveThaicavesAugust2025_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_thailandcaveThaicavesAugust2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});