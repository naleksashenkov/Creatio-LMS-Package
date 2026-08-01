define("Module_FormPage", /**SCHEMA_DEPS*/["ActionDashboardComponent"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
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
						"top": "large",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "#FD3F11"
				}
			},
			{
				"operation": "remove",
				"name": "LeftAreaContainer"
			},
			{
				"operation": "merge",
				"name": "ControlGroupContainer",
				"values": {
					"gap": {
						"columnGap": "large",
						"rowGap": "none"
					}
				}
			},
			{
				"operation": "insert",
				"name": "Button_d16ni55",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_d16ni55_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					}
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Button_nd95e1d",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_nd95e1d_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Button_dh5k34o",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_dh5k34o_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Button_uxu1tg4",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_uxu1tg4_caption)#",
					"color": "accent",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Label_e2ljwtg",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_e2ljwtg_caption)#",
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
				"name": "ExpansionPanel_x5n21co",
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
					"title": "#ResourceString(ExpansionPanel_x5n21co_title)#",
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
				"name": "ExpansionPanelToolsGridContainer_e50f1de4-1068-deb2-050d-d4a260048646",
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
				"parentName": "ExpansionPanel_x5n21co",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_4e77d4b9-06cd-62cf-26c7-5a75f19da99e",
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
				"parentName": "ExpansionPanelToolsGridContainer_e50f1de4-1068-deb2-050d-d4a260048646",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_eb635165-88d3-8e93-3cf5-baf8a16c6cd3",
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
				"parentName": "ExpansionPanel_x5n21co",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Name",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.Name",
					"control": "$Name",
					"multiline": false
				},
				"parentName": "ExpansionPanelGridContainer_eb635165-88d3-8e93-3cf5-baf8a16c6cd3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DateTimePicker_tnl9odf",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"pickerType": "datetime",
					"control": "$DateTimeAttribute_i1gkmj0",
					"label": "$Resources.Strings.DateTimeAttribute_i1gkmj0",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_eb635165-88d3-8e93-3cf5-baf8a16c6cd3",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ComboBox_gbm5590",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_dww761q",
					"label": "$Resources.Strings.LookupAttribute_dww761q",
					"labelPosition": "auto",
					"isAddAllowed": true,
					"showValueAsLink": true
				},
				"parentName": "ExpansionPanelGridContainer_eb635165-88d3-8e93-3cf5-baf8a16c6cd3",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "ComboBox_bxkqto1",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_exixw5a",
					"label": "$Resources.Strings.LookupAttribute_exixw5a",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_eb635165-88d3-8e93-3cf5-baf8a16c6cd3",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "GridContainer_ck86cqt",
				"values": {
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
						"top": "large",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "#00C753",
					"borderRadius": "medium",
					"layoutConfig": {}
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Label_txvoh8p",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_txvoh8p_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_ck86cqt",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_1fwaoip",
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
					"padding": {
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_ck86cqt",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FlexContainer_jpz6h3w",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.FlexContainer",
					"direction": "row",
					"items": [],
					"color": "transparent",
					"borderRadius": "none",
					"padding": {
						"top": "none",
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"justifyContent": "center",
					"gap": "small"
				},
				"parentName": "GridContainer_1fwaoip",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ManageFilesButton",
				"values": {
					"layoutConfig": {},
					"type": "crt.Button",
					"caption": "#ResourceString(UploadFilesButton_caption)#",
					"color": "accent",
					"disabled": false,
					"clicked": {
						"request": "usr.OpenModuleFilesPage"
					},
					"iconPosition": "only-text"
				},
				"parentName": "FlexContainer_jpz6h3w",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_j53l1cl",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_j53l1cl",
					"primaryColumnName": "DataGrid_j53l1clDS_Id",
					"columns": [
						{
							"id": "7793589d-5495-80bd-4ea1-2ee7dac87e10",
							"code": "DataGrid_j53l1clDS_Name",
							"caption": "#ResourceString(DataGrid_j53l1clDS_Name)#",
							"dataValueType": 28
						}
					]
				},
				"parentName": "GridContainer_1fwaoip",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ActionDashboard_ictvmiy",
				"values": {
					"type": "crt.ActionDashboard",
					"allowedActions": [
						"Call",
						"Email",
						"Feed",
						"Task"
					],
					"title": "#ResourceString(ActionDashboard_ictvmiy_title)#"
				},
				"parentName": "CardContentContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_uvxuyzh",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 6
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
						"top": "large",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#00C753",
					"borderRadius": "medium"
				},
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Label_iui5ovf",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_iui5ovf_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_uvxuyzh",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_ly6w9pf",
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
					"padding": {
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "large"
				},
				"parentName": "GridContainer_uvxuyzh",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Input_og2hh0j",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"multiline": true,
					"control": "$StringAttribute_6fl3tus",
					"label": "$Resources.Strings.StringAttribute_6fl3tus",
					"labelPosition": "above",
					"placeholder": ""
				},
				"parentName": "GridContainer_ly6w9pf",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_qac8jkl",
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
				"parentName": "GridContainer_ly6w9pf",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_g45bg1c",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 7,
						"colSpan": 2,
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
					"items": []
				},
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_0b2qguy",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 8,
						"colSpan": 2,
						"rowSpan": 5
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
						"top": "large",
						"right": "small",
						"bottom": "small",
						"left": "small"
					},
					"color": "#FDAB06",
					"borderRadius": "medium"
				},
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Label_1xz3efw",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_1xz3efw_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_0b2qguy",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_0ctk0vl",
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
				"parentName": "GridContainer_0b2qguy",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_aq66sfn",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 5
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
				"parentName": "GridContainer_0ctk0vl",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_bsjpo30",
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
				"parentName": "GridContainer_aq66sfn",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Input_pe5adt3",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"multiline": false,
					"control": "$StringAttribute_bfwnxhk",
					"label": "$Resources.Strings.StringAttribute_bfwnxhk",
					"labelPosition": "above",
					"placeholder": ""
				},
				"parentName": "GridContainer_bsjpo30",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_z7udrgp",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 4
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
					"padding": {
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "large"
				},
				"parentName": "GridContainer_aq66sfn",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Label_ypxroky",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_ypxroky_caption)#",
					"labelType": "title",
					"labelThickness": "normal",
					"labelEllipsis": false,
					"labelColor": "#181818",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_z7udrgp",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_96d4tzn",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 4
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
					"padding": {
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "TRANSPARENT",
					"borderRadius": "large"
				},
				"parentName": "GridContainer_z7udrgp",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_84jzpbt",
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
						"minmax(32px, 1fr)",
						"minmax(32px, 1fr)"
					],
					"rows": "minmax(max-content, 32px)",
					"gap": {
						"columnGap": "large"
					},
					"items": []
				},
				"parentName": "GridContainer_96d4tzn",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_vuldqj6",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_vuldqj6_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "ProcessOpenPageWatchVideoMVP",
							"processRunType": "RegardlessOfThePage"
						}
					},
					"icon": null,
					"iconPosition": "only-text"
				},
				"parentName": "GridContainer_84jzpbt",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_e5idtzh",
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
				"parentName": "GridContainer_aq66sfn",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Button_p5lld2a",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_p5lld2a_caption)#",
					"color": "accent",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					}
				},
				"parentName": "GridContainer_e5idtzh",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfig: /**SCHEMA_VIEW_MODEL_CONFIG*/{
			"attributes": {
				"Name": {
					"modelConfig": {
						"path": "PDS.Name"
					}
				},
				"Id": {
					"modelConfig": {
						"path": "PDS.Id"
					}
				},
				"DateTimeAttribute_i1gkmj0": {
					"modelConfig": {
						"path": "PDS.CreatedOn"
					}
				},
				"LookupAttribute_dww761q": {
					"modelConfig": {
						"path": "PDS.CreatedBy"
					}
				},
				"BooleanAttribute_m90cd22": {
					"modelConfig": {
						"path": "PDS.CanSkip"
					}
				},
				"StringAttribute_6fl3tus": {
					"modelConfig": {
						"path": "PDS.Text"
					}
				},
				"StringAttribute_bfwnxhk": {
					"modelConfig": {
						"path": "PDS.YouTubeLink"
					}
				},
				"DataGrid_j53l1cl": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_j53l1clDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_j53l1cl_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_j53l1clDS_Name": {
								"modelConfig": {
									"path": "DataGrid_j53l1clDS.Name"
								}
							},
							"DataGrid_j53l1clDS_Id": {
								"modelConfig": {
									"path": "DataGrid_j53l1clDS.Id"
								}
							}
						}
					}
				},
				"LookupAttribute_exixw5a": {
					"modelConfig": {
						"path": "PDS.Course"
					}
				},
				"DataGrid_j53l1cl_PredefinedFilter": {
					"value": null
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"PDS": {
					"type": "crt.EntityDataSource",
					"config": {
						"entitySchemaName": "Module"
					},
					"scope": "page"
				},
				"DataGrid_j53l1clDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "ModuleFile",
						"attributes": {
							"Name": {
								"path": "Name"
							}
						}
					}
				}
			},
			"primaryDataSourceName": "PDS",
			"dependencies": {
				"DataGrid_j53l1clDS": [
					{
						"attributePath": "Module",
						"relationPath": "PDS.Id"
					}
				]
			}
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "usr.OpenModuleFilesPage",
				handler: function (request) {
					const id = request.$context.attributes.Id;
					location.hash = 'CardModuleV2/ModuleFilesPage/edit/' + id;
				}
            }
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});