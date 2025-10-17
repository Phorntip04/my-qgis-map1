var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_GISbampattoR_1 = new ol.format.GeoJSON();
var features_GISbampattoR_1 = format_GISbampattoR_1.readFeatures(json_GISbampattoR_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GISbampattoR_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GISbampattoR_1.addFeatures(features_GISbampattoR_1);
var lyr_GISbampattoR_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GISbampattoR_1, 
                style: style_GISbampattoR_1,
                popuplayertitle: 'GIS bam&patto R',
                interactive: true,
                title: '<img src="styles/legend/GISbampattoR_1.png" /> GIS bam&patto R'
            });
var format_GISbampattoLE_2 = new ol.format.GeoJSON();
var features_GISbampattoLE_2 = format_GISbampattoLE_2.readFeatures(json_GISbampattoLE_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GISbampattoLE_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GISbampattoLE_2.addFeatures(features_GISbampattoLE_2);
var lyr_GISbampattoLE_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GISbampattoLE_2, 
                style: style_GISbampattoLE_2,
                popuplayertitle: 'GIS bam&patto LE',
                interactive: true,
                title: '<img src="styles/legend/GISbampattoLE_2.png" /> GIS bam&patto LE'
            });
var format_GISbampattoL_3 = new ol.format.GeoJSON();
var features_GISbampattoL_3 = format_GISbampattoL_3.readFeatures(json_GISbampattoL_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GISbampattoL_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GISbampattoL_3.addFeatures(features_GISbampattoL_3);
var lyr_GISbampattoL_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GISbampattoL_3, 
                style: style_GISbampattoL_3,
                popuplayertitle: 'GIS bam&patto L',
                interactive: true,
                title: '<img src="styles/legend/GISbampattoL_3.png" /> GIS bam&patto L'
            });
var format_LkmzL_4 = new ol.format.GeoJSON();
var features_LkmzL_4 = format_LkmzL_4.readFeatures(json_LkmzL_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LkmzL_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LkmzL_4.addFeatures(features_LkmzL_4);
var lyr_LkmzL_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LkmzL_4, 
                style: style_LkmzL_4,
                popuplayertitle: 'L.kmz Σ══╪Φ╣ L',
                interactive: true,
                title: '<img src="styles/legend/LkmzL_4.png" /> L.kmz Σ══╪Φ╣ L'
            });
var format_LEkmzLE_5 = new ol.format.GeoJSON();
var features_LEkmzLE_5 = format_LEkmzLE_5.readFeatures(json_LEkmzLE_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LEkmzLE_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LEkmzLE_5.addFeatures(features_LEkmzLE_5);
var lyr_LEkmzLE_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LEkmzLE_5, 
                style: style_LEkmzLE_5,
                popuplayertitle: 'LE.kmz α┴τ┤╖├╥┬ LE',
                interactive: true,
                title: '<img src="styles/legend/LEkmzLE_5.png" /> LE.kmz α┴τ┤╖├╥┬ LE'
            });
var format_LEkmzLE_6 = new ol.format.GeoJSON();
var features_LEkmzLE_6 = format_LEkmzLE_6.readFeatures(json_LEkmzLE_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LEkmzLE_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LEkmzLE_6.addFeatures(features_LEkmzLE_6);
var lyr_LEkmzLE_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LEkmzLE_6, 
                style: style_LEkmzLE_6,
                popuplayertitle: 'LE.kmz α┴τ┤╖├╥┬ LE',
                interactive: true,
                title: '<img src="styles/legend/LEkmzLE_6.png" /> LE.kmz α┴τ┤╖├╥┬ LE'
            });
var format_TkmzT_7 = new ol.format.GeoJSON();
var features_TkmzT_7 = format_TkmzT_7.readFeatures(json_TkmzT_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TkmzT_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TkmzT_7.addFeatures(features_TkmzT_7);
var lyr_TkmzT_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TkmzT_7, 
                style: style_TkmzT_7,
                popuplayertitle: 'T.kmz  α┴τ┤╖├╥┬ T',
                interactive: true,
                title: '<img src="styles/legend/TkmzT_7.png" /> T.kmz  α┴τ┤╖├╥┬ T'
            });
var format_R001R001kmz_8 = new ol.format.GeoJSON();
var features_R001R001kmz_8 = format_R001R001kmz_8.readFeatures(json_R001R001kmz_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R001R001kmz_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R001R001kmz_8.addFeatures(features_R001R001kmz_8);
var lyr_R001R001kmz_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R001R001kmz_8, 
                style: style_R001R001kmz_8,
                popuplayertitle: 'α┴τ┤╖├╥┬ R001 R001.kmz',
                interactive: true,
                title: '<img src="styles/legend/R001R001kmz_8.png" /> α┴τ┤╖├╥┬ R001 R001.kmz'
            });
var format_R002R002kmz_9 = new ol.format.GeoJSON();
var features_R002R002kmz_9 = format_R002R002kmz_9.readFeatures(json_R002R002kmz_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R002R002kmz_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R002R002kmz_9.addFeatures(features_R002R002kmz_9);
var lyr_R002R002kmz_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R002R002kmz_9, 
                style: style_R002R002kmz_9,
                popuplayertitle: 'α┴τ┤╖├╥┬ R002 R002.kmz',
                interactive: true,
                title: '<img src="styles/legend/R002R002kmz_9.png" /> α┴τ┤╖├╥┬ R002 R002.kmz'
            });
var format_LkmzL_10 = new ol.format.GeoJSON();
var features_LkmzL_10 = format_LkmzL_10.readFeatures(json_LkmzL_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LkmzL_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LkmzL_10.addFeatures(features_LkmzL_10);
var lyr_LkmzL_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LkmzL_10, 
                style: style_LkmzL_10,
                popuplayertitle: 'L.kmz α┴Θ┤╖├╥┬ L',
                interactive: true,
                title: '<img src="styles/legend/LkmzL_10.png" /> L.kmz α┴Θ┤╖├╥┬ L'
            });
var format_LL_11 = new ol.format.GeoJSON();
var features_LL_11 = format_LL_11.readFeatures(json_LL_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LL_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LL_11.addFeatures(features_LL_11);
var lyr_LL_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LL_11, 
                style: style_LL_11,
                popuplayertitle: 'ทันย่า L L',
                interactive: true,
                title: '<img src="styles/legend/LL_11.png" /> ทันย่า L L'
            });
var format_RR_12 = new ol.format.GeoJSON();
var features_RR_12 = format_RR_12.readFeatures(json_RR_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RR_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RR_12.addFeatures(features_RR_12);
var lyr_RR_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RR_12, 
                style: style_RR_12,
                popuplayertitle: 'ทันย่า R R',
                interactive: true,
                title: '<img src="styles/legend/RR_12.png" /> ทันย่า R R'
            });
var format_TT_13 = new ol.format.GeoJSON();
var features_TT_13 = format_TT_13.readFeatures(json_TT_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TT_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TT_13.addFeatures(features_TT_13);
var lyr_TT_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TT_13, 
                style: style_TT_13,
                popuplayertitle: 'ทันย่า T T',
                interactive: true,
                title: '<img src="styles/legend/TT_13.png" /> ทันย่า T T'
            });
var format__14 = new ol.format.GeoJSON();
var features__14 = format__14.readFeatures(json__14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__14.addFeatures(features__14);
var lyr__14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__14, 
                style: style__14,
                popuplayertitle: 'เสาไฟฟ้า',
                interactive: true,
                title: '<img src="styles/legend/_14.png" /> เสาไฟฟ้า'
            });
var format__15 = new ol.format.GeoJSON();
var features__15 = format__15.readFeatures(json__15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__15.addFeatures(features__15);
var lyr__15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__15, 
                style: style__15,
                popuplayertitle: 'หลุม ลูกระนาด',
                interactive: true,
                title: '<img src="styles/legend/_15.png" /> หลุม ลูกระนาด'
            });
var format__16 = new ol.format.GeoJSON();
var features__16 = format__16.readFeatures(json__16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__16.addFeatures(features__16);
var lyr__16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__16, 
                style: style__16,
                popuplayertitle: 'ถังขยะ',
                interactive: true,
                title: '<img src="styles/legend/_16.png" /> ถังขยะ'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GISbampattoR_1.setVisible(true);lyr_GISbampattoLE_2.setVisible(true);lyr_GISbampattoL_3.setVisible(true);lyr_LkmzL_4.setVisible(true);lyr_LEkmzLE_5.setVisible(true);lyr_LEkmzLE_6.setVisible(true);lyr_TkmzT_7.setVisible(true);lyr_R001R001kmz_8.setVisible(true);lyr_R002R002kmz_9.setVisible(true);lyr_LkmzL_10.setVisible(true);lyr_LL_11.setVisible(true);lyr_RR_12.setVisible(true);lyr_TT_13.setVisible(true);lyr__14.setVisible(true);lyr__15.setVisible(true);lyr__16.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GISbampattoR_1,lyr_GISbampattoLE_2,lyr_GISbampattoL_3,lyr_LkmzL_4,lyr_LEkmzLE_5,lyr_LEkmzLE_6,lyr_TkmzT_7,lyr_R001R001kmz_8,lyr_R002R002kmz_9,lyr_LkmzL_10,lyr_LL_11,lyr_RR_12,lyr_TT_13,lyr__14,lyr__15,lyr__16];
lyr_GISbampattoR_1.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_GISbampattoLE_2.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_GISbampattoL_3.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LkmzL_4.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LEkmzLE_5.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LEkmzLE_6.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_TkmzT_7.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_R001R001kmz_8.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_R002R002kmz_9.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LkmzL_10.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LL_11.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_RR_12.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_TT_13.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr__14.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'layer': 'layer', 'path': 'path', });
lyr__15.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'layer': 'layer', 'path': 'path', });
lyr__16.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'layer': 'layer', 'path': 'path', });
lyr_GISbampattoR_1.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_GISbampattoLE_2.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_GISbampattoL_3.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LkmzL_4.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LEkmzLE_5.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LEkmzLE_6.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_TkmzT_7.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_R001R001kmz_8.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_R002R002kmz_9.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LkmzL_10.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LL_11.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_RR_12.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_TT_13.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr__14.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__15.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__16.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_GISbampattoR_1.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_GISbampattoLE_2.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_GISbampattoL_3.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LkmzL_4.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LEkmzLE_5.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LEkmzLE_6.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_TkmzT_7.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_R001R001kmz_8.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_R002R002kmz_9.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LkmzL_10.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LL_11.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_RR_12.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_TT_13.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr__14.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__15.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__16.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__16.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});