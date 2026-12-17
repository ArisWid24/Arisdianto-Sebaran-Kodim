var wms_layers = [];


        var lyr_ESRIGraydark_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (dark)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Kodim_1 = new ol.format.GeoJSON();
var features_Kodim_1 = format_Kodim_1.readFeatures(json_Kodim_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kodim_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kodim_1.addFeatures(features_Kodim_1);
var lyr_Kodim_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kodim_1, 
                style: style_Kodim_1,
                popuplayertitle: 'Kodim',
                interactive: false,
    title: 'Kodim<br />\
    <img src="styles/legend/Kodim_1_0.png" /> Kodim 0501/Jakarta Pusat<br />\
    <img src="styles/legend/Kodim_1_1.png" /> Kodim 0502/Jakarta Utara<br />\
    <img src="styles/legend/Kodim_1_2.png" /> Kodim 0503/Jakarta Barat<br />\
    <img src="styles/legend/Kodim_1_3.png" /> Kodim 0504/Jakarta Selatan<br />\
    <img src="styles/legend/Kodim_1_4.png" /> Kodim 0505/Jakarta Timur<br />\
    <img src="styles/legend/Kodim_1_5.png" /> Kodim 0506/Kota Tangerang<br />\
    <img src="styles/legend/Kodim_1_6.png" /> Kodim 0507/Kota Bekasi<br />\
    <img src="styles/legend/Kodim_1_7.png" /> Kodim 0508/Depok<br />\
    <img src="styles/legend/Kodim_1_8.png" /> Kodim 0509/Kabupaten Bekasi<br />\
    <img src="styles/legend/Kodim_1_9.png" /> Kodim 0510/Kabupaten Tangerang<br />' });
var format_Dibawahkodamjaya_2 = new ol.format.GeoJSON();
var features_Dibawahkodamjaya_2 = format_Dibawahkodamjaya_2.readFeatures(json_Dibawahkodamjaya_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dibawahkodamjaya_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dibawahkodamjaya_2.addFeatures(features_Dibawahkodamjaya_2);
var lyr_Dibawahkodamjaya_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dibawahkodamjaya_2, 
                style: style_Dibawahkodamjaya_2,
                popuplayertitle: 'Dibawah kodam jaya',
                interactive: false,
    title: 'Dibawah kodam jaya<br />\
    <img src="styles/legend/Dibawahkodamjaya_2_0.png" /> Kodim 0501/Jakarta Pusat<br />\
    <img src="styles/legend/Dibawahkodamjaya_2_1.png" /> Korem 051/Wijayakarta<br />\
    <img src="styles/legend/Dibawahkodamjaya_2_2.png" /> Korem 052/Wijayakrama<br />' });
var format_AdminkotaKab_3 = new ol.format.GeoJSON();
var features_AdminkotaKab_3 = format_AdminkotaKab_3.readFeatures(json_AdminkotaKab_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AdminkotaKab_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AdminkotaKab_3.addFeatures(features_AdminkotaKab_3);
var lyr_AdminkotaKab_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AdminkotaKab_3, 
                style: style_AdminkotaKab_3,
                popuplayertitle: 'Admin kota Kab',
                interactive: false,
                title: '<img src="styles/legend/AdminkotaKab_3.png" /> Admin kota Kab'
            });
var format_Markas_4 = new ol.format.GeoJSON();
var features_Markas_4 = format_Markas_4.readFeatures(json_Markas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Markas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Markas_4.addFeatures(features_Markas_4);
var lyr_Markas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Markas_4, 
                style: style_Markas_4,
                popuplayertitle: 'Markas',
                interactive: true,
                title: '<img src="styles/legend/Markas_4.png" /> Markas'
            });

lyr_ESRIGraydark_0.setVisible(true);lyr_Kodim_1.setVisible(true);lyr_Dibawahkodamjaya_2.setVisible(true);lyr_AdminkotaKab_3.setVisible(true);lyr_Markas_4.setVisible(true);
var layersList = [lyr_ESRIGraydark_0,lyr_Kodim_1,lyr_Dibawahkodamjaya_2,lyr_AdminkotaKab_3,lyr_Markas_4];
lyr_Kodim_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Kodim': 'Kodim', 'layer': 'layer', 'path': 'path', });
lyr_Dibawahkodamjaya_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Kodim': 'Kodim', 'layer': 'layer', 'path': 'path', 'Korem': 'Korem', });
lyr_AdminkotaKab_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'layer': 'layer', 'path': 'path', });
lyr_Markas_4.set('fieldAliases', {'Name': 'Name', 'Wikipedia': 'Wikipedia', });
lyr_Kodim_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kodim': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Dibawahkodamjaya_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Kodim': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'Korem': 'TextEdit', });
lyr_AdminkotaKab_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Markas_4.set('fieldImages', {'Name': 'TextEdit', 'Wikipedia': 'TextEdit', });
lyr_Kodim_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Kodim': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Dibawahkodamjaya_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Kodim': 'no label', 'layer': 'no label', 'path': 'no label', 'Korem': 'no label', });
lyr_AdminkotaKab_3.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Markas_4.set('fieldLabels', {'Name': 'inline label - visible with data', 'Wikipedia': 'inline label - visible with data', });
lyr_Markas_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});