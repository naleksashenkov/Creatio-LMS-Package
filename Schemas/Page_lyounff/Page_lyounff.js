define("Page_lyounff", /**SCHEMA_DEPS*/["ActionDashboardComponent"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "CardContentWrapper",
				"values": {
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				}
			},
			{
				"operation": "merge",
				"name": "LeftModulesContainer",
				"values": {
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "small",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"justifyContent": "start",
					"gap": "small"
				}
			},
			{
				"operation": "merge",
				"name": "LeftAreaProfileContainer",
				"values": {
					"columns": [
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": "small"
					},
					"padding": {
						"top": "small",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#FD3F11",
					"borderRadius": "large",
					"layoutConfig": {}
				}
			},
			{
				"operation": "remove",
				"name": "LeftAreaContainer"
			},
			{
				"operation": "remove",
				"name": "CardContentContainer"
			},
			{
				"operation": "remove",
				"name": "Tabs"
			},
			{
				"operation": "remove",
				"name": "GeneralInfoTab"
			},
			{
				"operation": "insert",
				"name": "Button_ugh0e6y",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_ugh0e6y_caption)#",
					"color": "accent",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "ProcessMVPCourseTest",
							"processRunType": "RegardlessOfThePage"
						}
					},
					"iconPosition": "left-icon",
					"icon": "process-button-icon"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Label_5jmkmld",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_5jmkmld_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "LeftAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_2hf3i5x",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_2hf3i5x_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "10"
				},
				"parentName": "LeftAreaProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_32b54f3b-8a74-4b06-5fbe-da2e5c217a3d",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_553ce24f-b33e-b82c-d927-2dffb15ea1e7",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "ExpansionPanelToolsGridContainer_32b54f3b-8a74-4b06-5fbe-da2e5c217a3d",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_9eff7e7d-786d-9dd4-82a2-7ee4f4cb426a",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)",
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": 24,
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_2hf3i5x",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_g5eqx7n",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_xh8lbnp",
					"label": "$Resources.Strings.LookupAttribute_xh8lbnp",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": "",
					"readonly": false
				},
				"parentName": "ExpansionPanelGridContainer_9eff7e7d-786d-9dd4-82a2-7ee4f4cb426a",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_63fpf9y",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.LookupAttribute_ahumjf3",
					"ariaLabel": "#ResourceString(ComboBox_63fpf9y_ariaLabel)#",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"labelPosition": "auto",
					"readonly": true,
					"loading": false,
					"control": "$LookupAttribute_ahumjf3",
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_9eff7e7d-786d-9dd4-82a2-7ee4f4cb426a",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ComboBox_w5jd10i",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_2y1z4oj",
					"label": "$Resources.Strings.LookupAttribute_2y1z4oj",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_9eff7e7d-786d-9dd4-82a2-7ee4f4cb426a",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DateTimePicker_d1vmvzf",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"control": "$DateTimeAttribute_gp1y2dy",
					"label": "$Resources.Strings.DateTimeAttribute_gp1y2dy",
					"labelPosition": "auto",
					"pickerType": "date"
				},
				"parentName": "ExpansionPanelGridContainer_9eff7e7d-786d-9dd4-82a2-7ee4f4cb426a",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "ComboBox_qi7dwoy",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 5,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_l93bh1w",
					"label": "$Resources.Strings.LookupAttribute_l93bh1w",
					"labelPosition": "auto",
					"isAddAllowed": true,
					"showValueAsLink": true
				},
				"parentName": "ExpansionPanelGridContainer_9eff7e7d-786d-9dd4-82a2-7ee4f4cb426a",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "GridContainer_i0nikil",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 2
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "CardContentWrapper",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FlexContainer_llo6m3n",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.FlexContainer",
					"direction": "column",
					"items": []
				},
				"parentName": "GridContainer_i0nikil",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_lsn3yl2",
				"values": {
					"layoutConfig": {},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "small"
					},
					"items": [],
					"padding": {
						"top": "small",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#03A8F4",
					"borderRadius": "medium"
				},
				"parentName": "FlexContainer_llo6m3n",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Label_x0ijho9",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_x0ijho9_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_lsn3yl2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_2im6nm8",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large"
					},
					"items": [],
					"padding": {
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_lsn3yl2",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_vjydz0r",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_2im6nm8",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_1kzi3iw",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large"
					},
					"items": []
				},
				"parentName": "GridContainer_vjydz0r",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ComboBox_0bc4k7w",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_e26l78a",
					"label": "$Resources.Strings.LookupAttribute_e26l78a",
					"labelPosition": "hidden",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "GridContainer_1kzi3iw",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_05qg2z5",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large"
					},
					"items": []
				},
				"parentName": "GridContainer_1kzi3iw",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Button_d1yyo9k",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_d1yyo9k_caption)#",
					"color": "accent",
					"disabled": false,
					"clicked": {
						"request": "crt.UpdateRecordRequest",
						"params": {
							"entityName": "Module",
							"recordId": "$ModuleId"
						}
					},
					"iconPosition": "only-text"
				},
				"parentName": "GridContainer_05qg2z5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_0qh257s",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_0qh257s_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "GridContainer_05qg2z5",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_2hpbd4m",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large"
					},
					"items": []
				},
				"parentName": "GridContainer_1kzi3iw",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Button_xgn9c3i",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_xgn9c3i_caption)#",
					"color": "warn",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					}
				},
				"parentName": "GridContainer_2hpbd4m",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_18plkb1",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_vjydz0r",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_ay2b8ps",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_ay2b8ps_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "90"
				},
				"parentName": "GridContainer_18plkb1",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_1bba48c7-3fdd-cb59-f569-a50a40e1b81b",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_ay2b8ps",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_eb3e7403-028e-ec45-d7be-8d4b2247dc5f",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "ExpansionPanelToolsGridContainer_1bba48c7-3fdd-cb59-f569-a50a40e1b81b",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_b229fd67-feb9-7d4f-f0dd-c186cebcc394",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)",
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": 24,
						"rowGap": 0
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_ay2b8ps",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Slider_3oeqlpi",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Slider",
					"color": "accent",
					"value": 70,
					"minValue": 0,
					"maxValue": 100,
					"step": 1,
					"label": "#ResourceString(Slider_3oeqlpi_label)#",
					"labelPosition": null,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_b229fd67-feb9-7d4f-f0dd-c186cebcc394",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_rhd2amk",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 14
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "small"
					},
					"items": [],
					"padding": {
						"top": "small",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#FDAB06",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_i0nikil",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_8jzm3nc",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_rhd2amk",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_93ay7ls",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_8jzm3nc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Label_8h7vl54",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_8h7vl54_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_93ay7ls",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_92wbtch",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_rhd2amk",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_dizc1ni",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_92wbtch",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_oo8f5k5",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_dizc1ni",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_xhq9eqa",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_xhq9eqa_title)#",
						"data": {
							"providing": {
								"schemaName": "Module",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Module"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"decimalPrecision": 0,
								"thousandSeparator": " "
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_xhq9eqa_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "green"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "GridContainer_oo8f5k5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_vxufym5",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 2
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_vxufym5_title)#",
						"data": {
							"providing": {
								"schemaName": "Module",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 1,
											"aggregationEvalType": 2,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Id"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Module"
									}
								},
								"sectionBindingColumn": {
									"path": "Id"
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"decimalPrecision": 0,
								"thousandSeparator": " "
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "Course",
							"attributes": {
								"ModuleId": {
									"path": "Module.Id",
									"type": "ForwardReference"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_vxufym5_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "red"
						},
						"theme": "full-fill"
					},
					"sectionBindingColumnRecordId": "$Id",
					"selected": true
				},
				"parentName": "GridContainer_oo8f5k5",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_r1wdao6",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large"
					},
					"items": []
				},
				"parentName": "GridContainer_dizc1ni",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_fucvfgd",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_fucvfgd_title)#",
						"data": {
							"providing": {
								"schemaName": "Course",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 3,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "TimePassing"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Course"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"decimalPrecision": 0,
								"thousandSeparator": " "
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_fucvfgd_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "celestial-blue"
						},
						"theme": "full-fill"
					}
				},
				"parentName": "GridContainer_r1wdao6",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_xmnnmth",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_xmnnmth_title)#",
						"data": {
							"providing": {
								"schemaName": "Course",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 3,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "Grade"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Course"
									}
								},
								"sectionBindingColumn": {
									"path": null
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"decimalPrecision": 0,
								"thousandSeparator": " "
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "Course",
							"attributes": {
								"ModuleId": {
									"path": "Module.Id",
									"type": "ForwardReference"
								}
							}
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_xmnnmth_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "celestial-blue"
						},
						"theme": "full-fill"
					},
					"selected": true,
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "GridContainer_r1wdao6",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_79t7a5s",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 1,
						"rowSpan": 4
					},
					"type": "crt.GridContainer",
					"columns": [
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "GridContainer_rhd2amk",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GaugeWidget_3zvtubc",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 7
					},
					"type": "crt.GaugeWidget",
					"config": {
						"title": "#ResourceString(GaugeWidget_3zvtubc_title)#",
						"data": {
							"providing": {
								"schemaName": "Course",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 5,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "CourseCompletion"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Course"
									}
								},
								"sectionBindingColumn": {
									"path": null
								}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"thousandSeparator": " "
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "Course",
							"attributes": {
								"ModuleId": {
									"path": "Module.Id",
									"type": "ForwardReference"
								}
							}
						},
						"text": {
							"template": "#ResourceString(GaugeWidget_3zvtubc_template)#",
							"metricMacros": "{0}"
						},
						"layout": {
							"color": "violet"
						},
						"theme": "full-fill",
						"thresholds": {
							"25": {
								"color": "#FF4013"
							},
							"50": {
								"color": "#0058EF"
							},
							"75": {
								"color": "#22AC14"
							}
						},
						"min": 25,
						"max": 100,
						"orderDirection": 1
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "GridContainer_79t7a5s",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ChartWidget_oivjpqo",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 7
					},
					"type": "crt.ChartWidget",
					"config": {
						"title": "#ResourceString(ChartWidget_oivjpqo_title)#",
						"color": "violet",
						"theme": "full-fill",
						"scales": {
							"stacked": false,
							"xAxis": {
								"name": "",
								"formatting": {
									"type": "string",
									"maxLinesCount": 2,
									"maxLineLength": 10
								}
							},
							"yAxis": {
								"name": "",
								"formatting": {
									"type": "number",
									"thousandAbbreviation": {
										"enabled": true
									}
								}
							}
						},
						"series": [
							{
								"color": "violet",
								"type": "line",
								"label": "#ResourceString(ChartWidget_oivjpqo_series_0)#",
								"legend": {
									"enabled": false
								},
								"data": {
									"providing": {
										"schemaName": "Course",
										"rowCount": 50,
										"sectionBindingColumn": {
											"path": "Id"
										},
										"grouping": {
											"column": [
												{
													"isVisible": true,
													"expression": {
														"functionType": 3,
														"datePartType": 1,
														"expressionType": 1,
														"functionArgument": {
															"columnPath": "CreatedOn",
															"expressionType": 0
														}
													}
												},
												{
													"isVisible": true,
													"expression": {
														"functionType": 3,
														"datePartType": 3,
														"expressionType": 1,
														"functionArgument": {
															"columnPath": "CreatedOn",
															"expressionType": 0
														}
													}
												}
											],
											"type": "by-date-part"
										},
										"aggregation": {
											"column": {
												"expression": {
													"expressionType": 1,
													"functionType": 2,
													"aggregationType": 3,
													"aggregationEvalType": 0,
													"functionArgument": {
														"expressionType": 0,
														"columnPath": "Grade"
													}
												}
											}
										},
										"filters": {
											"filter": {
												"items": {
													"columnIsNotNullFilter": {
														"comparisonType": 2,
														"filterType": 2,
														"isEnabled": true,
														"isNull": false,
														"trimDateTimeParameterToDate": false,
														"leftExpression": {
															"expressionType": 0,
															"columnPath": "CreatedOn"
														}
													}
												},
												"logicalOperation": 0,
												"isEnabled": true,
												"filterType": 6,
												"rootSchemaName": "Course"
											}
										}
									},
									"formatting": {
										"type": "number",
										"decimalSeparator": ",",
										"thousandSeparator": " "
									}
								}
							}
						],
						"seriesOrder": {
							"type": "by-aggregation-value",
							"direction": 1,
							"seriesIndex": 0
						}
					},
					"selected": true,
					"dragging": false,
					"currentLayoutConfig": {
						"column": 1,
						"row": 1,
						"rowSpan": 9,
						"colSpan": 1
					},
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "GridContainer_79t7a5s",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "LeftAreaContainer",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": "large",
						"rowGap": "small"
					},
					"padding": {
						"top": "small",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#4F43C1",
					"borderRadius": "large",
					"items": [],
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					}
				},
				"parentName": "CardContentWrapper",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Label_znybw9e",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_znybw9e_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "LeftAreaContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanel_coky4n5",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_coky4n5_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "10"
				},
				"parentName": "LeftAreaContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_c74e08c7-b49c-19ca-2e24-03f998f65e57",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 24px)",
					"columns": [
						"minmax(32px, 1fr)"
					],
					"styles": {
						"overflow-x": "hidden"
					},
					"items": []
				},
				"parentName": "ExpansionPanel_coky4n5",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_5486e111-2fc6-c8fd-ff53-06478f87200d",
				"values": {
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"layoutConfig": {
						"colSpan": 1,
						"column": 1,
						"row": 1,
						"rowSpan": 1
					}
				},
				"parentName": "ExpansionPanelToolsGridContainer_c74e08c7-b49c-19ca-2e24-03f998f65e57",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"values": {
					"type": "crt.GridContainer",
					"rows": "minmax(max-content, 32px)",
					"columns": [
						"minmax(64px, 1fr)",
						"minmax(64px, 1fr)"
					],
					"gap": {
						"columnGap": 24,
						"rowGap": "none"
					},
					"styles": {
						"overflow-x": "hidden"
					},
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					}
				},
				"parentName": "ExpansionPanel_coky4n5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "IndicatorWidget_ccpk7an",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.IndicatorWidget",
					"config": {
						"title": "#ResourceString(IndicatorWidget_ccpk7an_title)#",
						"data": {
							"providing": {
								"schemaName": "Course",
								"aggregation": {
									"column": {
										"expression": {
											"expressionType": 1,
											"functionType": 2,
											"aggregationType": 3,
											"aggregationEvalType": 0,
											"functionArgument": {
												"expressionType": 0,
												"columnPath": "CourseCompletion"
											}
										}
									}
								},
								"filters": {
									"filter": {
										"items": {},
										"logicalOperation": 0,
										"isEnabled": true,
										"filterType": 6,
										"rootSchemaName": "Course"
									}
								},
								"sectionBindingColumn": {}
							},
							"formatting": {
								"type": "number",
								"decimalSeparator": ",",
								"thousandSeparator": " "
							}
						},
						"dataSourceConfig": {
							"entitySchemaName": "Course"
						},
						"text": {
							"template": "#ResourceString(IndicatorWidget_ccpk7an_template)#",
							"metricMacros": "{0}",
							"fontSizeMode": "large"
						},
						"layout": {
							"color": "green"
						},
						"theme": "without-fill"
					},
					"selected": true,
					"sectionBindingColumnRecordId": "$Id"
				},
				"parentName": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Input_6ljskae",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"control": "$StringAttribute_48t9pee",
					"label": "$Resources.Strings.StringAttribute_48t9pee",
					"labelPosition": "above",
					"multiline": false,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Input_3btspnc",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"control": "$StringAttribute_cvkft7r",
					"label": "$Resources.Strings.StringAttribute_cvkft7r",
					"labelPosition": "auto",
					"multiline": false
				},
				"parentName": "ExpansionPanelGridContainer_e408cf27-3e10-17ac-4db4-fb29c6ffa2f7",
				"propertyName": "items",
				"index": 2
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{
			"attributes": {
				"LookupAttribute_2y1z4oj": {
					"modelConfig": {
						"path": "CourseDS.StudentName"
					}
				},
				"DateTimeAttribute_gp1y2dy": {
					"modelConfig": {
						"path": "CourseDS.DateStart"
					}
				},
				"StringAttribute_48t9pee": {
					"modelConfig": {
						"path": "CourseDS.ModulesFinished"
					}
				},
				"StringAttribute_cvkft7r": {
					"modelConfig": {
						"path": "CourseDS.ModulesRemain"
					}
				},
				"StringAttribute_q4ch6e7": {
					"modelConfig": {
						"path": "CourseDS.Name"
					}
				},
				"LookupAttribute_e26l78a": {
					"modelConfig": {
						"path": "CourseDS.CurrentModule"
					}
				},
				"ModuleId": {
					"modelConfig": {
						"path": "CourseDS.ModuleId"
					}
				},
				"LookupAttribute_xh8lbnp": {
					"modelConfig": {
						"path": "CourseDS.TitleCourse"
					}
				},
				"LookupAttribute_ahumjf3": {
					"modelConfig": {
						"path": "CourseDS.Type"
					}
				},
				"LookupAttribute_l93bh1w": {
					"modelConfig": {
						"path": "CourseDS.CaseStart"
					}
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"CourseDS": {
					"type": "crt.EntityDataSource",
					"scope": "page",
					"config": {
						"entitySchemaName": "Course",
						"attributes": {
							"ModuleId": {
								"path": "Module.Id",
								"type": "ForwardReference"
							}
						}
					}
				}
			},
			"primaryDataSourceName": "CourseDS"
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});