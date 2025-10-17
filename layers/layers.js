var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_LL_1 = new ol.format.GeoJSON();
var features_LL_1 = format_LL_1.readFeatures(json_LL_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LL_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LL_1.addFeatures(features_LL_1);
var lyr_LL_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LL_1, 
                style: style_LL_1,
                popuplayertitle: '╖╤╣┬Φ╥ L L',
                interactive: true,
                title: '<img src="styles/legend/LL_1.png" /> ╖╤╣┬Φ╥ L L'
            });
var format_Le1Le_2 = new ol.format.GeoJSON();
var features_Le1Le_2 = format_Le1Le_2.readFeatures(json_Le1Le_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Le1Le_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Le1Le_2.addFeatures(features_Le1Le_2);
var lyr_Le1Le_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Le1Le_2, 
                style: style_Le1Le_2,
                popuplayertitle: '╖╤╣┬Φ╥ Le (1) Le',
                interactive: true,
                title: '<img src="styles/legend/Le1Le_2.png" /> ╖╤╣┬Φ╥ Le (1) Le'
            });
var format_RR_3 = new ol.format.GeoJSON();
var features_RR_3 = format_RR_3.readFeatures(json_RR_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RR_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RR_3.addFeatures(features_RR_3);
var lyr_RR_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RR_3, 
                style: style_RR_3,
                popuplayertitle: '╖╤╣┬Φ╥ R R',
                interactive: true,
                title: '<img src="styles/legend/RR_3.png" /> ╖╤╣┬Φ╥ R R'
            });
var format_TT_4 = new ol.format.GeoJSON();
var features_TT_4 = format_TT_4.readFeatures(json_TT_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TT_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TT_4.addFeatures(features_TT_4);
var lyr_TT_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TT_4, 
                style: style_TT_4,
                popuplayertitle: '╖╤╣┬Φ╥ T T',
                interactive: true,
                title: '<img src="styles/legend/TT_4.png" /> ╖╤╣┬Φ╥ T T'
            });
var format_GISbampattoR_5 = new ol.format.GeoJSON();
var features_GISbampattoR_5 = format_GISbampattoR_5.readFeatures(json_GISbampattoR_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GISbampattoR_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GISbampattoR_5.addFeatures(features_GISbampattoR_5);
var lyr_GISbampattoR_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GISbampattoR_5, 
                style: style_GISbampattoR_5,
                popuplayertitle: 'GIS bam&patto R',
                interactive: true,
                title: '<img src="styles/legend/GISbampattoR_5.png" /> GIS bam&patto R'
            });
var format_GISbampattoLE_6 = new ol.format.GeoJSON();
var features_GISbampattoLE_6 = format_GISbampattoLE_6.readFeatures(json_GISbampattoLE_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GISbampattoLE_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GISbampattoLE_6.addFeatures(features_GISbampattoLE_6);
var lyr_GISbampattoLE_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GISbampattoLE_6, 
                style: style_GISbampattoLE_6,
                popuplayertitle: 'GIS bam&patto LE',
                interactive: true,
                title: '<img src="styles/legend/GISbampattoLE_6.png" /> GIS bam&patto LE'
            });
var format_GISbampattoL_7 = new ol.format.GeoJSON();
var features_GISbampattoL_7 = format_GISbampattoL_7.readFeatures(json_GISbampattoL_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GISbampattoL_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GISbampattoL_7.addFeatures(features_GISbampattoL_7);
var lyr_GISbampattoL_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GISbampattoL_7, 
                style: style_GISbampattoL_7,
                popuplayertitle: 'GIS bam&patto L',
                interactive: true,
                title: '<img src="styles/legend/GISbampattoL_7.png" /> GIS bam&patto L'
            });
var format_LkmzL_8 = new ol.format.GeoJSON();
var features_LkmzL_8 = format_LkmzL_8.readFeatures(json_LkmzL_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LkmzL_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LkmzL_8.addFeatures(features_LkmzL_8);
var lyr_LkmzL_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LkmzL_8, 
                style: style_LkmzL_8,
                popuplayertitle: 'L.kmz Σ══╪Φ╣ L',
                interactive: true,
                title: '<img src="styles/legend/LkmzL_8.png" /> L.kmz Σ══╪Φ╣ L'
            });
var format_LEkmzLE_9 = new ol.format.GeoJSON();
var features_LEkmzLE_9 = format_LEkmzLE_9.readFeatures(json_LEkmzLE_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LEkmzLE_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LEkmzLE_9.addFeatures(features_LEkmzLE_9);
var lyr_LEkmzLE_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LEkmzLE_9, 
                style: style_LEkmzLE_9,
                popuplayertitle: 'LE.kmz α┴τ┤╖├╥┬ LE',
                interactive: true,
                title: '<img src="styles/legend/LEkmzLE_9.png" /> LE.kmz α┴τ┤╖├╥┬ LE'
            });
var format_LEkmzLE_10 = new ol.format.GeoJSON();
var features_LEkmzLE_10 = format_LEkmzLE_10.readFeatures(json_LEkmzLE_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LEkmzLE_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LEkmzLE_10.addFeatures(features_LEkmzLE_10);
var lyr_LEkmzLE_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LEkmzLE_10, 
                style: style_LEkmzLE_10,
                popuplayertitle: 'LE.kmz α┴τ┤╖├╥┬ LE',
                interactive: true,
                title: '<img src="styles/legend/LEkmzLE_10.png" /> LE.kmz α┴τ┤╖├╥┬ LE'
            });
var format_TkmzT_11 = new ol.format.GeoJSON();
var features_TkmzT_11 = format_TkmzT_11.readFeatures(json_TkmzT_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TkmzT_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TkmzT_11.addFeatures(features_TkmzT_11);
var lyr_TkmzT_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TkmzT_11, 
                style: style_TkmzT_11,
                popuplayertitle: 'T.kmz  α┴τ┤╖├╥┬ T',
                interactive: true,
                title: '<img src="styles/legend/TkmzT_11.png" /> T.kmz  α┴τ┤╖├╥┬ T'
            });
var format_R001R001kmz_12 = new ol.format.GeoJSON();
var features_R001R001kmz_12 = format_R001R001kmz_12.readFeatures(json_R001R001kmz_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R001R001kmz_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R001R001kmz_12.addFeatures(features_R001R001kmz_12);
var lyr_R001R001kmz_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R001R001kmz_12, 
                style: style_R001R001kmz_12,
                popuplayertitle: 'α┴τ┤╖├╥┬ R001 R001.kmz',
                interactive: true,
                title: '<img src="styles/legend/R001R001kmz_12.png" /> α┴τ┤╖├╥┬ R001 R001.kmz'
            });
var format_R002R002kmz_13 = new ol.format.GeoJSON();
var features_R002R002kmz_13 = format_R002R002kmz_13.readFeatures(json_R002R002kmz_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_R002R002kmz_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_R002R002kmz_13.addFeatures(features_R002R002kmz_13);
var lyr_R002R002kmz_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_R002R002kmz_13, 
                style: style_R002R002kmz_13,
                popuplayertitle: 'α┴τ┤╖├╥┬ R002 R002.kmz',
                interactive: true,
                title: '<img src="styles/legend/R002R002kmz_13.png" /> α┴τ┤╖├╥┬ R002 R002.kmz'
            });
var format_LkmzL_14 = new ol.format.GeoJSON();
var features_LkmzL_14 = format_LkmzL_14.readFeatures(json_LkmzL_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LkmzL_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LkmzL_14.addFeatures(features_LkmzL_14);
var lyr_LkmzL_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LkmzL_14, 
                style: style_LkmzL_14,
                popuplayertitle: 'L.kmz α┴Θ┤╖├╥┬ L',
                interactive: true,
                title: '<img src="styles/legend/LkmzL_14.png" /> L.kmz α┴Θ┤╖├╥┬ L'
            });
var format_LL_15 = new ol.format.GeoJSON();
var features_LL_15 = format_LL_15.readFeatures(json_LL_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LL_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LL_15.addFeatures(features_LL_15);
var lyr_LL_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LL_15, 
                style: style_LL_15,
                popuplayertitle: 'ทันย่า L L',
                interactive: true,
                title: '<img src="styles/legend/LL_15.png" /> ทันย่า L L'
            });
var format_RR_16 = new ol.format.GeoJSON();
var features_RR_16 = format_RR_16.readFeatures(json_RR_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RR_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RR_16.addFeatures(features_RR_16);
var lyr_RR_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RR_16, 
                style: style_RR_16,
                popuplayertitle: 'ทันย่า R R',
                interactive: true,
                title: '<img src="styles/legend/RR_16.png" /> ทันย่า R R'
            });
var format_TT_17 = new ol.format.GeoJSON();
var features_TT_17 = format_TT_17.readFeatures(json_TT_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TT_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TT_17.addFeatures(features_TT_17);
var lyr_TT_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TT_17, 
                style: style_TT_17,
                popuplayertitle: 'ทันย่า T T',
                interactive: true,
                title: '<img src="styles/legend/TT_17.png" /> ทันย่า T T'
            });
var format__18 = new ol.format.GeoJSON();
var features__18 = format__18.readFeatures(json__18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__18.addFeatures(features__18);
var lyr__18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__18, 
                style: style__18,
                popuplayertitle: 'เสาไฟฟ้า',
                interactive: true,
                title: '<img src="styles/legend/_18.png" /> เสาไฟฟ้า'
            });
var format__19 = new ol.format.GeoJSON();
var features__19 = format__19.readFeatures(json__19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__19.addFeatures(features__19);
var lyr__19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__19, 
                style: style__19,
                popuplayertitle: 'หลุม ลูกระนาด',
                interactive: true,
                title: '<img src="styles/legend/_19.png" /> หลุม ลูกระนาด'
            });
var format__20 = new ol.format.GeoJSON();
var features__20 = format__20.readFeatures(json__20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__20.addFeatures(features__20);
var lyr__20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__20, 
                style: style__20,
                popuplayertitle: 'ถังขยะ',
                interactive: true,
                title: '<img src="styles/legend/_20.png" /> ถังขยะ'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_LL_1.setVisible(true);lyr_Le1Le_2.setVisible(true);lyr_RR_3.setVisible(true);lyr_TT_4.setVisible(true);lyr_GISbampattoR_5.setVisible(true);lyr_GISbampattoLE_6.setVisible(true);lyr_GISbampattoL_7.setVisible(true);lyr_LkmzL_8.setVisible(true);lyr_LEkmzLE_9.setVisible(true);lyr_LEkmzLE_10.setVisible(true);lyr_TkmzT_11.setVisible(true);lyr_R001R001kmz_12.setVisible(true);lyr_R002R002kmz_13.setVisible(true);lyr_LkmzL_14.setVisible(true);lyr_LL_15.setVisible(true);lyr_RR_16.setVisible(true);lyr_TT_17.setVisible(true);lyr__18.setVisible(true);lyr__19.setVisible(true);lyr__20.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_LL_1,lyr_Le1Le_2,lyr_RR_3,lyr_TT_4,lyr_GISbampattoR_5,lyr_GISbampattoLE_6,lyr_GISbampattoL_7,lyr_LkmzL_8,lyr_LEkmzLE_9,lyr_LEkmzLE_10,lyr_TkmzT_11,lyr_R001R001kmz_12,lyr_R002R002kmz_13,lyr_LkmzL_14,lyr_LL_15,lyr_RR_16,lyr_TT_17,lyr__18,lyr__19,lyr__20];
lyr_LL_1.set('fieldAliases', {});
lyr_Le1Le_2.set('fieldAliases', {});
lyr_RR_3.set('fieldAliases', {});
lyr_TT_4.set('fieldAliases', {});
lyr_GISbampattoR_5.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_GISbampattoLE_6.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_GISbampattoL_7.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LkmzL_8.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LEkmzLE_9.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LEkmzLE_10.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_TkmzT_11.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_R001R001kmz_12.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_R002R002kmz_13.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LkmzL_14.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_LL_15.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_RR_16.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_TT_17.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr__18.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'layer': 'layer', 'path': 'path', });
lyr__19.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'layer': 'layer', 'path': 'path', });
lyr__20.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'layer': 'layer', 'path': 'path', });
lyr_LL_1.set('fieldImages', {});
lyr_Le1Le_2.set('fieldImages', {});
lyr_RR_3.set('fieldImages', {});
lyr_TT_4.set('fieldImages', {});
lyr_GISbampattoR_5.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_GISbampattoLE_6.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_GISbampattoL_7.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LkmzL_8.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LEkmzLE_9.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LEkmzLE_10.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_TkmzT_11.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_R001R001kmz_12.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_R002R002kmz_13.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LkmzL_14.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_LL_15.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_RR_16.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_TT_17.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr__18.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__19.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr__20.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_LL_1.set('fieldLabels', {});
lyr_Le1Le_2.set('fieldLabels', {});
lyr_RR_3.set('fieldLabels', {});
lyr_TT_4.set('fieldLabels', {});
lyr_GISbampattoR_5.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_GISbampattoLE_6.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_GISbampattoL_7.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LkmzL_8.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LEkmzLE_9.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LEkmzLE_10.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_TkmzT_11.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_R001R001kmz_12.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_R002R002kmz_13.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LkmzL_14.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_LL_15.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_RR_16.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_TT_17.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr__18.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__19.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__20.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr__20.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});