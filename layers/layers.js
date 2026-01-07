ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([101.966118, 2.180088, 102.690587, 2.567870]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_StateBoundary4_3 = new ol.format.GeoJSON();
var features_StateBoundary4_3 = format_StateBoundary4_3.readFeatures(json_StateBoundary4_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_StateBoundary4_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StateBoundary4_3.addFeatures(features_StateBoundary4_3);
var lyr_StateBoundary4_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StateBoundary4_3,
maxResolution:840.1339845678589,
 
                style: style_StateBoundary4_3,
                popuplayertitle: 'State Boundary #4',
                interactive: false,
                title: '<img src="styles/legend/StateBoundary4_3.png" /> State Boundary #4'
            });
var format_MASBoundary_4 = new ol.format.GeoJSON();
var features_MASBoundary_4 = format_MASBoundary_4.readFeatures(json_MASBoundary_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_MASBoundary_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MASBoundary_4.addFeatures(features_MASBoundary_4);
var lyr_MASBoundary_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MASBoundary_4, 
                style: style_MASBoundary_4,
                popuplayertitle: 'MAS Boundary',
                interactive: false,
                title: '<img src="styles/legend/MASBoundary_4.png" /> MAS Boundary'
            });
var format_SgMelakaBasinInverse_5 = new ol.format.GeoJSON();
var features_SgMelakaBasinInverse_5 = format_SgMelakaBasinInverse_5.readFeatures(json_SgMelakaBasinInverse_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgMelakaBasinInverse_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgMelakaBasinInverse_5.addFeatures(features_SgMelakaBasinInverse_5);
var lyr_SgMelakaBasinInverse_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgMelakaBasinInverse_5, 
                style: style_SgMelakaBasinInverse_5,
                popuplayertitle: 'Sg Melaka Basin (Inverse)',
                interactive: false,
                title: '<img src="styles/legend/SgMelakaBasinInverse_5.png" /> Sg Melaka Basin (Inverse)'
            });
var format_SgMelakaBasin_6 = new ol.format.GeoJSON();
var features_SgMelakaBasin_6 = format_SgMelakaBasin_6.readFeatures(json_SgMelakaBasin_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgMelakaBasin_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgMelakaBasin_6.addFeatures(features_SgMelakaBasin_6);
var lyr_SgMelakaBasin_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgMelakaBasin_6,
maxResolution:560.0893230452392,
 
                style: style_SgMelakaBasin_6,
                popuplayertitle: 'Sg Melaka Basin',
                interactive: false,
                title: '<img src="styles/legend/SgMelakaBasin_6.png" /> Sg Melaka Basin'
            });
var format_SgMelakaTributary_7 = new ol.format.GeoJSON();
var features_SgMelakaTributary_7 = format_SgMelakaTributary_7.readFeatures(json_SgMelakaTributary_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgMelakaTributary_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgMelakaTributary_7.addFeatures(features_SgMelakaTributary_7);
var lyr_SgMelakaTributary_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgMelakaTributary_7, 
                style: style_SgMelakaTributary_7,
                popuplayertitle: 'Sg Melaka Tributary',
                interactive: true,
                title: '<img src="styles/legend/SgMelakaTributary_7.png" /> Sg Melaka Tributary'
            });
var format_SgMelaka_8 = new ol.format.GeoJSON();
var features_SgMelaka_8 = format_SgMelaka_8.readFeatures(json_SgMelaka_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgMelaka_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgMelaka_8.addFeatures(features_SgMelaka_8);
var lyr_SgMelaka_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgMelaka_8,
maxResolution:140.0223307613098,
 
                style: style_SgMelaka_8,
                popuplayertitle: 'Sg Melaka',
                interactive: true,
                title: '<img src="styles/legend/SgMelaka_8.png" /> Sg Melaka'
            });
var format_WTP_9 = new ol.format.GeoJSON();
var features_WTP_9 = format_WTP_9.readFeatures(json_WTP_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WTP_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WTP_9.addFeatures(features_WTP_9);
var lyr_WTP_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WTP_9, 
                style: style_WTP_9,
                popuplayertitle: 'WTP',
                interactive: true,
                title: '<img src="styles/legend/WTP_9.png" /> WTP'
            });
var format_AquacultureSite_10 = new ol.format.GeoJSON();
var features_AquacultureSite_10 = format_AquacultureSite_10.readFeatures(json_AquacultureSite_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_AquacultureSite_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AquacultureSite_10.addFeatures(features_AquacultureSite_10);
var lyr_AquacultureSite_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AquacultureSite_10, 
                style: style_AquacultureSite_10,
                popuplayertitle: 'Aquaculture Site',
                interactive: true,
                title: '<img src="styles/legend/AquacultureSite_10.png" /> Aquaculture Site'
            });
var format_SamplingStn_11 = new ol.format.GeoJSON();
var features_SamplingStn_11 = format_SamplingStn_11.readFeatures(json_SamplingStn_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SamplingStn_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SamplingStn_11.addFeatures(features_SamplingStn_11);
var lyr_SamplingStn_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SamplingStn_11, 
                style: style_SamplingStn_11,
                popuplayertitle: 'Sampling Stn',
                interactive: true,
                title: '<img src="styles/legend/SamplingStn_11.png" /> Sampling Stn'
            });
var group_WebmapSungaiMelaka = new ol.layer.Group({
                                layers: [lyr_SgMelakaBasinInverse_5,lyr_SgMelakaBasin_6,lyr_SgMelakaTributary_7,lyr_SgMelaka_8,lyr_WTP_9,lyr_AquacultureSite_10,lyr_SamplingStn_11,],
                                fold: 'open',
                                title: 'Webmap Sungai Melaka'});
var group_MASBoundary = new ol.layer.Group({
                                layers: [lyr_MASBoundary_4,],
                                fold: 'open',
                                title: 'MAS Boundary'});
var group_StateBoundary = new ol.layer.Group({
                                layers: [lyr_StateBoundary4_3,],
                                fold: 'open',
                                title: 'State Boundary'});

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_StateBoundary4_3.setVisible(true);lyr_MASBoundary_4.setVisible(true);lyr_SgMelakaBasinInverse_5.setVisible(true);lyr_SgMelakaBasin_6.setVisible(true);lyr_SgMelakaTributary_7.setVisible(true);lyr_SgMelaka_8.setVisible(true);lyr_WTP_9.setVisible(true);lyr_AquacultureSite_10.setVisible(true);lyr_SamplingStn_11.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleMaps_1,lyr_GoogleSatellite_2,group_StateBoundary,group_MASBoundary,group_WebmapSungaiMelaka];
lyr_StateBoundary4_3.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'NL_NAME_1': 'NL_NAME_1', 'VARNAME_1': 'VARNAME_1', });
lyr_MASBoundary_4.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'OBJECTID_1': 'OBJECTID_1', 'ISO3': 'ISO3', 'NAME_ENGLI': 'NAME_ENGLI', 'NAME_ISO': 'NAME_ISO', 'NAME_FAO': 'NAME_FAO', 'NAME_LOCAL': 'NAME_LOCAL', 'NAME_OBSOL': 'NAME_OBSOL', 'NAME_VARIA': 'NAME_VARIA', 'NAME_NONLA': 'NAME_NONLA', 'NAME_FRENC': 'NAME_FRENC', 'NAME_SPANI': 'NAME_SPANI', 'NAME_RUSSI': 'NAME_RUSSI', 'NAME_ARABI': 'NAME_ARABI', 'NAME_CHINE': 'NAME_CHINE', 'WASPARTOF': 'WASPARTOF', 'CONTAINS': 'CONTAINS', 'SOVEREIGN': 'SOVEREIGN', 'ISO2': 'ISO2', 'WWW': 'WWW', 'FIPS': 'FIPS', 'ISON': 'ISON', 'VALIDFR': 'VALIDFR', 'VALIDTO': 'VALIDTO', 'POP2000': 'POP2000', 'SQKM': 'SQKM', 'POPSQKM': 'POPSQKM', 'UNREGION1': 'UNREGION1', 'UNREGION2': 'UNREGION2', 'DEVELOPING': 'DEVELOPING', 'CIS': 'CIS', 'Transition': 'Transition', 'OECD': 'OECD', 'WBREGION': 'WBREGION', 'WBINCOME': 'WBINCOME', 'WBDEBT': 'WBDEBT', 'WBOTHER': 'WBOTHER', 'CEEAC': 'CEEAC', 'CEMAC': 'CEMAC', 'CEPLG': 'CEPLG', 'COMESA': 'COMESA', 'EAC': 'EAC', 'ECOWAS': 'ECOWAS', 'IGAD': 'IGAD', 'IOC': 'IOC', 'MRU': 'MRU', 'SACU': 'SACU', 'UEMOA': 'UEMOA', 'UMA': 'UMA', 'PALOP': 'PALOP', 'PARTA': 'PARTA', 'CACM': 'CACM', 'EurAsEC': 'EurAsEC', 'Agadir': 'Agadir', 'SAARC': 'SAARC', 'ASEAN': 'ASEAN', 'NAFTA': 'NAFTA', 'GCC': 'GCC', 'CSN': 'CSN', 'CARICOM': 'CARICOM', 'EU': 'EU', 'CAN': 'CAN', 'ACP': 'ACP', 'Landlocked': 'Landlocked', 'AOSIS': 'AOSIS', 'SIDS': 'SIDS', 'Islands': 'Islands', 'LDC': 'LDC', });
lyr_SgMelakaBasinInverse_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'FCD': 'FCD', 'FNM': 'FNM', 'NAM': 'NAM', 'ARM': 'ARM', 'STATE': 'STATE', 'CATEGORY': 'CATEGORY', 'GlobalID': 'GlobalID', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', });
lyr_SgMelakaBasin_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'FCD': 'FCD', 'FNM': 'FNM', 'NAM': 'NAM', 'ARM': 'ARM', 'STATE': 'STATE', 'CATEGORY': 'CATEGORY', 'GlobalID': 'GlobalID', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', });
lyr_SgMelakaTributary_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'Length_km': 'Length_km', });
lyr_SgMelaka_8.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'name': 'name', 'Length_km': 'Length_km', });
lyr_WTP_9.set('fieldAliases', {'ID': 'ID', 'NAME': 'NAME', 'NOTE': 'NOTE', 'COORDINATE': 'COORDINATE', 'LAT. (Y)': 'LAT. (Y)', 'LONG. (X)': 'LONG. (X)', });
lyr_AquacultureSite_10.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_SamplingStn_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'NAME': 'NAME', 'CLASS': 'CLASS', 'LAT (Y)': 'LAT (Y)', 'LONG (X)': 'LONG (X)', 'COORDINATE': 'COORDINATE', 'OG': 'OG', '140824': '140824', 'CLASS B': 'CLASS B', });
lyr_StateBoundary4_3.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_0': 'TextEdit', 'ID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'TYPE_1': 'TextEdit', 'ENGTYPE_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'VARNAME_1': 'TextEdit', });
lyr_MASBoundary_4.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_0': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'ISO3': 'TextEdit', 'NAME_ENGLI': 'TextEdit', 'NAME_ISO': 'TextEdit', 'NAME_FAO': 'TextEdit', 'NAME_LOCAL': 'TextEdit', 'NAME_OBSOL': 'TextEdit', 'NAME_VARIA': 'TextEdit', 'NAME_NONLA': 'TextEdit', 'NAME_FRENC': 'TextEdit', 'NAME_SPANI': 'TextEdit', 'NAME_RUSSI': 'TextEdit', 'NAME_ARABI': 'TextEdit', 'NAME_CHINE': 'TextEdit', 'WASPARTOF': 'TextEdit', 'CONTAINS': 'TextEdit', 'SOVEREIGN': 'TextEdit', 'ISO2': 'TextEdit', 'WWW': 'TextEdit', 'FIPS': 'TextEdit', 'ISON': 'TextEdit', 'VALIDFR': 'TextEdit', 'VALIDTO': 'TextEdit', 'POP2000': 'TextEdit', 'SQKM': 'TextEdit', 'POPSQKM': 'TextEdit', 'UNREGION1': 'TextEdit', 'UNREGION2': 'TextEdit', 'DEVELOPING': 'TextEdit', 'CIS': 'TextEdit', 'Transition': 'TextEdit', 'OECD': 'TextEdit', 'WBREGION': 'TextEdit', 'WBINCOME': 'TextEdit', 'WBDEBT': 'TextEdit', 'WBOTHER': 'TextEdit', 'CEEAC': 'TextEdit', 'CEMAC': 'TextEdit', 'CEPLG': 'TextEdit', 'COMESA': 'TextEdit', 'EAC': 'TextEdit', 'ECOWAS': 'TextEdit', 'IGAD': 'TextEdit', 'IOC': 'TextEdit', 'MRU': 'TextEdit', 'SACU': 'TextEdit', 'UEMOA': 'TextEdit', 'UMA': 'TextEdit', 'PALOP': 'TextEdit', 'PARTA': 'TextEdit', 'CACM': 'TextEdit', 'EurAsEC': 'TextEdit', 'Agadir': 'TextEdit', 'SAARC': 'TextEdit', 'ASEAN': 'TextEdit', 'NAFTA': 'TextEdit', 'GCC': 'TextEdit', 'CSN': 'TextEdit', 'CARICOM': 'TextEdit', 'EU': 'TextEdit', 'CAN': 'TextEdit', 'ACP': 'TextEdit', 'Landlocked': 'TextEdit', 'AOSIS': 'TextEdit', 'SIDS': 'TextEdit', 'Islands': 'TextEdit', 'LDC': 'TextEdit', });
lyr_SgMelakaBasinInverse_5.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'FCD': 'TextEdit', 'FNM': 'TextEdit', 'NAM': 'TextEdit', 'ARM': 'TextEdit', 'STATE': 'TextEdit', 'CATEGORY': 'TextEdit', 'GlobalID': 'TextEdit', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', });
lyr_SgMelakaBasin_6.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'FCD': 'TextEdit', 'FNM': 'TextEdit', 'NAM': 'TextEdit', 'ARM': 'TextEdit', 'STATE': 'TextEdit', 'CATEGORY': 'TextEdit', 'GlobalID': 'TextEdit', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', });
lyr_SgMelakaTributary_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'Length_km': 'TextEdit', });
lyr_SgMelaka_8.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'name': 'TextEdit', 'Length_km': 'TextEdit', });
lyr_WTP_9.set('fieldImages', {'ID': 'TextEdit', 'NAME': 'TextEdit', 'NOTE': 'TextEdit', 'COORDINATE': 'TextEdit', 'LAT. (Y)': 'TextEdit', 'LONG. (X)': 'TextEdit', });
lyr_AquacultureSite_10.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_SamplingStn_11.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'NAME': 'TextEdit', 'CLASS': 'TextEdit', 'LAT (Y)': 'TextEdit', 'LONG (X)': 'TextEdit', 'COORDINATE': 'TextEdit', 'OG': 'TextEdit', '140824': 'TextEdit', 'CLASS B': 'TextEdit', });
lyr_StateBoundary4_3.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'TYPE_1': 'no label', 'ENGTYPE_1': 'no label', 'NL_NAME_1': 'no label', 'VARNAME_1': 'no label', });
lyr_MASBoundary_4.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'OBJECTID_1': 'no label', 'ISO3': 'no label', 'NAME_ENGLI': 'no label', 'NAME_ISO': 'no label', 'NAME_FAO': 'no label', 'NAME_LOCAL': 'no label', 'NAME_OBSOL': 'no label', 'NAME_VARIA': 'no label', 'NAME_NONLA': 'no label', 'NAME_FRENC': 'no label', 'NAME_SPANI': 'no label', 'NAME_RUSSI': 'no label', 'NAME_ARABI': 'no label', 'NAME_CHINE': 'no label', 'WASPARTOF': 'no label', 'CONTAINS': 'no label', 'SOVEREIGN': 'no label', 'ISO2': 'no label', 'WWW': 'no label', 'FIPS': 'no label', 'ISON': 'no label', 'VALIDFR': 'no label', 'VALIDTO': 'no label', 'POP2000': 'no label', 'SQKM': 'no label', 'POPSQKM': 'no label', 'UNREGION1': 'no label', 'UNREGION2': 'no label', 'DEVELOPING': 'no label', 'CIS': 'no label', 'Transition': 'no label', 'OECD': 'no label', 'WBREGION': 'no label', 'WBINCOME': 'no label', 'WBDEBT': 'no label', 'WBOTHER': 'no label', 'CEEAC': 'no label', 'CEMAC': 'no label', 'CEPLG': 'no label', 'COMESA': 'no label', 'EAC': 'no label', 'ECOWAS': 'no label', 'IGAD': 'no label', 'IOC': 'no label', 'MRU': 'no label', 'SACU': 'no label', 'UEMOA': 'no label', 'UMA': 'no label', 'PALOP': 'no label', 'PARTA': 'no label', 'CACM': 'no label', 'EurAsEC': 'no label', 'Agadir': 'no label', 'SAARC': 'no label', 'ASEAN': 'no label', 'NAFTA': 'no label', 'GCC': 'no label', 'CSN': 'no label', 'CARICOM': 'no label', 'EU': 'no label', 'CAN': 'no label', 'ACP': 'no label', 'Landlocked': 'no label', 'AOSIS': 'no label', 'SIDS': 'no label', 'Islands': 'no label', 'LDC': 'no label', });
lyr_SgMelakaBasinInverse_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'FCD': 'no label', 'FNM': 'no label', 'NAM': 'no label', 'ARM': 'no label', 'STATE': 'no label', 'CATEGORY': 'no label', 'GlobalID': 'no label', 'SHAPE_STAr': 'no label', 'SHAPE_STLe': 'no label', });
lyr_SgMelakaBasin_6.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'FCD': 'hidden field', 'FNM': 'hidden field', 'NAM': 'hidden field', 'ARM': 'hidden field', 'STATE': 'hidden field', 'CATEGORY': 'hidden field', 'GlobalID': 'hidden field', 'SHAPE_STAr': 'hidden field', 'SHAPE_STLe': 'hidden field', });
lyr_SgMelakaTributary_7.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'no label', 'Length_km': 'hidden field', });
lyr_SgMelaka_8.set('fieldLabels', {'fid': 'hidden field', 'full_id': 'hidden field', 'name': 'no label', 'Length_km': 'hidden field', });
lyr_WTP_9.set('fieldLabels', {'ID': 'hidden field', 'NAME': 'inline label - always visible', 'NOTE': 'hidden field', 'COORDINATE': 'hidden field', 'LAT. (Y)': 'hidden field', 'LONG. (X)': 'hidden field', });
lyr_AquacultureSite_10.set('fieldLabels', {'id': 'hidden field', 'Name': 'hidden field', });
lyr_SamplingStn_11.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'NAME': 'inline label - always visible', 'CLASS': 'hidden field', 'LAT (Y)': 'hidden field', 'LONG (X)': 'hidden field', 'COORDINATE': 'inline label - always visible', 'OG': 'hidden field', '140824': 'hidden field', 'CLASS B': 'hidden field', });
lyr_SamplingStn_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});