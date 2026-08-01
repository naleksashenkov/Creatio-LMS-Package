define("EducationMaterial_FormPage", /**SCHEMA_DEPS*/["@creatio/sdk"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk)/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "SaveButton",
				"values": {
					"color": "primary",
					"caption": "#ResourceString(SaveButton_caption)#",
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "CancelButton",
				"values": {
					"caption": "#ResourceString(CancelButton_caption)#",
					"color": "primary",
					"iconPosition": "only-text"
				}
			},
			{
				"operation": "merge",
				"name": "CloseButton",
				"values": {
					"iconPosition": "only-text"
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
						"right": "none",
						"bottom": "none",
						"left": "none"
					},
					"color": "#0090E9"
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
				"name": "Button_lp7k7c4",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_lp7k7c4_caption)#",
					"color": "default",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Button_0a14xor",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_0a14xor_caption)#",
					"color": "default",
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
				"name": "Button_v1yj2na",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_v1yj2na_caption)#",
					"color": "default",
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
				"name": "Button_qlnee0j",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_qlnee0j_caption)#",
					"color": "default",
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
				"name": "ExpansionPanel_m7u6d16",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "#ResourceString(ExpansionPanel_m7u6d16_title)#",
					"toggleType": "material",
					"togglePosition": "after",
					"expanded": true,
					"labelColor": "#004fd6",
					"fullWidthHeader": true,
					"titleWidth": "90"
				},
				"parentName": "LeftAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsGridContainer_02962edf-9b6b-2dfd-074d-06c5d0e185e3",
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
				"parentName": "ExpansionPanel_m7u6d16",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelToolsInnerFlexContainer_52599409-f14c-21ba-e714-f4e1ae3b1cdb",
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
				"parentName": "ExpansionPanelToolsGridContainer_02962edf-9b6b-2dfd-074d-06c5d0e185e3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ExpansionPanelGridContainer_17ab6b45-f533-d5a5-6132-6f74f75c566f",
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
				"parentName": "ExpansionPanel_m7u6d16",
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
				"parentName": "ExpansionPanelGridContainer_17ab6b45-f533-d5a5-6132-6f74f75c566f",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DateTimePicker_y0v05ik",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.DateTimePicker",
					"pickerType": "datetime",
					"control": "$DateTimeAttribute_vhh5sd2",
					"label": "$Resources.Strings.DateTimeAttribute_vhh5sd2",
					"labelPosition": "auto"
				},
				"parentName": "ExpansionPanelGridContainer_17ab6b45-f533-d5a5-6132-6f74f75c566f",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ComboBox_qsw18bt",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 3,
						"colSpan": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"loading": false,
					"control": "$LookupAttribute_0sxq5t2",
					"label": "$Resources.Strings.LookupAttribute_0sxq5t2",
					"labelPosition": "auto",
					"isAddAllowed": false,
					"showValueAsLink": true,
					"placeholder": ""
				},
				"parentName": "ExpansionPanelGridContainer_17ab6b45-f533-d5a5-6132-6f74f75c566f",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GridContainer_0aogzw0",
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
					"color": "#0090E9",
					"borderRadius": "medium"
				},
				"parentName": "LeftModulesContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Label_wtwx0vi",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_wtwx0vi_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_0aogzw0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_7nn26x3",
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
				"parentName": "GridContainer_0aogzw0",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "FlexContainer_j6b9myr",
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
				"parentName": "GridContainer_7nn26x3",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ManageFilesButton",
				"values": {
					"layoutConfig": {},
					"type": "crt.Button",
					"caption": "#ResourceString(ManageFilesButton_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "usr.OpenMaterialForEducationFilesPage"
					},
					"iconPosition": "only-text",
					"icon": null
				},
				"parentName": "FlexContainer_j6b9myr",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "DataGrid_8oxvidj",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.DataGrid",
					"items": "$DataGrid_8oxvidj",
					"primaryColumnName": "DataGrid_8oxvidjDS_Id",
					"columns": [
						{
							"id": "f91efe3d-9270-47af-3cc4-c2550ff5eae9",
							"code": "DataGrid_8oxvidjDS_Name",
							"caption": "#ResourceString(DataGrid_8oxvidjDS_Name)#",
							"dataValueType": 28
						}
					]
				},
				"parentName": "GridContainer_7nn26x3",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_v5fqg45",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 2,
						"rowSpan": 3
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
					"color": "#0090E9",
					"borderRadius": "large"
				},
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Label_6h5ohcj",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_6h5ohcj_caption)#",
					"labelType": "title",
					"labelThickness": "semibold",
					"labelEllipsis": false,
					"labelColor": "#FFFFFF",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_v5fqg45",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_81s3evt",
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
				"parentName": "GridContainer_v5fqg45",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Input_vtsvb7l",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"multiline": false,
					"control": "$StringAttribute_vqkcs1i",
					"label": "$Resources.Strings.StringAttribute_vqkcs1i",
					"labelPosition": "above",
					"placeholder": ""
				},
				"parentName": "GridContainer_81s3evt",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_s0jchiu",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 4,
						"colSpan": 2,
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
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_3ms33g2",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 5,
						"colSpan": 2,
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
					"color": "#0090E9",
					"borderRadius": "medium"
				},
				"parentName": "ControlGroupContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "GridContainer_90aa9pc",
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
					"padding": {
						"top": "large",
						"right": "large",
						"bottom": "large",
						"left": "large"
					},
					"color": "primary",
					"borderRadius": "medium"
				},
				"parentName": "GridContainer_3ms33g2",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_wt5kslh",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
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
				"parentName": "GridContainer_90aa9pc",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_49tmbf0",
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
				"parentName": "GridContainer_wt5kslh",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Input_dgap046",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"control": "$StringAttribute_hefs12f",
					"label": "$Resources.Strings.StringAttribute_hefs12f",
					"labelPosition": "auto",
					"multiline": false
				},
				"parentName": "GridContainer_49tmbf0",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_hwbvtud",
				"values": {
					"layoutConfig": {
						"column": 2,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 5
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
				"parentName": "GridContainer_wt5kslh",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Label_onjlev3",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Label",
					"caption": "#ResourceString(Label_onjlev3_caption)#",
					"labelType": "title",
					"labelThickness": "normal",
					"labelEllipsis": false,
					"labelColor": "#181818",
					"labelBackgroundColor": "transparent",
					"labelTextAlign": "center"
				},
				"parentName": "GridContainer_hwbvtud",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "GridContainer_q3n9ygq",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 2,
						"colSpan": 1,
						"rowSpan": 5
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
				"parentName": "GridContainer_hwbvtud",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "GridContainer_44x7dcy",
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
				"parentName": "GridContainer_wt5kslh",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Button_cdi2n1v",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Button",
					"caption": "#ResourceString(Button_cdi2n1v_caption)#",
					"color": "primary",
					"disabled": false,
					"clicked": {
						"request": "crt.RunBusinessProcessRequest"
					},
					"iconPosition": "only-text"
				},
				"parentName": "GridContainer_44x7dcy",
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
				"DateTimeAttribute_vhh5sd2": {
					"modelConfig": {
						"path": "PDS.CreatedOn"
					}
				},
				"LookupAttribute_0sxq5t2": {
					"modelConfig": {
						"path": "PDS.CreatedBy"
					}
				},
				"StringAttribute_vqkcs1i": {
					"modelConfig": {
						"path": "PDS.Text"
					}
				},
				"StringAttribute_hefs12f": {
					"modelConfig": {
						"path": "PDS.YouTubeLink"
					}
				},
				"DataGrid_8oxvidj": {
					"isCollection": true,
					"modelConfig": {
						"path": "DataGrid_8oxvidjDS",
						"filterAttributes": [
							{
								"loadOnChange": true,
								"name": "DataGrid_8oxvidj_PredefinedFilter"
							}
						]
					},
					"viewModelConfig": {
						"attributes": {
							"DataGrid_8oxvidjDS_Name": {
								"modelConfig": {
									"path": "DataGrid_8oxvidjDS.Name"
								}
							},
							"DataGrid_8oxvidjDS_Id": {
								"modelConfig": {
									"path": "DataGrid_8oxvidjDS.Id"
								}
							}
						}
					}
				},
				"DataGrid_8oxvidj_PredefinedFilter": {
					"value": null
				}
			}
		}/**SCHEMA_VIEW_MODEL_CONFIG*/,
		modelConfig: /**SCHEMA_MODEL_CONFIG*/{
			"dataSources": {
				"PDS": {
					"type": "crt.EntityDataSource",
					"config": {
						"entitySchemaName": "EducationMaterial"
					},
					"scope": "page"
				},
				"DataGrid_8oxvidjDS": {
					"type": "crt.EntityDataSource",
					"scope": "viewElement",
					"config": {
						"entitySchemaName": "EducationMaterialFile",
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
				"DataGrid_8oxvidjDS": [
					{
						"attributePath": "EducationMaterial",
						"relationPath": "PDS.Id"
					}
				]
			}
		}/**SCHEMA_MODEL_CONFIG*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				request: "usr.OpenMaterialForEducationFilesPage",
				handler: function (request) {
					const id = request.$context.attributes.Id;
					location.hash = 'CardModuleV2/MaterialsForEducationFilesPage/edit/' + id;
				}
			},
			{
				request: "crt.ClosePageRequest",
				handler: async (request, next) => {
					const handlerChain = sdk.HandlerChainService.instance;

					await handlerChain.process({
						type: 'crt.OpenPageRequest',
						schemaName: 'EducationMaterial_ListPage'
					});
				}
			},
			{
				request: "crt.SaveRecordRequest",
				handler: async (request, next) => {

					const saveResult = await next.handle(request);

					const handlerChain = sdk.HandlerChainService.instance;

					await handlerChain.process({
						type: 'crt.UpdateRecordRequest',
						entityName: 'EducationMaterial',
						recordId: request.$context.Id.__zone_symbol__value
					});

					return saveResult;
				}
			},
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});