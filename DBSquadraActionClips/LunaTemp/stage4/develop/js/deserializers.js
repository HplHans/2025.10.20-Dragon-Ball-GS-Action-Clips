var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i972 = root || request.c( 'UnityEngine.JointSpring' )
  var i973 = data
  i972.spring = i973[0]
  i972.damper = i973[1]
  i972.targetPosition = i973[2]
  return i972
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i974 = root || request.c( 'UnityEngine.JointMotor' )
  var i975 = data
  i974.m_TargetVelocity = i975[0]
  i974.m_Force = i975[1]
  i974.m_FreeSpin = i975[2]
  return i974
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i976 = root || request.c( 'UnityEngine.JointLimits' )
  var i977 = data
  i976.m_Min = i977[0]
  i976.m_Max = i977[1]
  i976.m_Bounciness = i977[2]
  i976.m_BounceMinVelocity = i977[3]
  i976.m_ContactDistance = i977[4]
  i976.minBounce = i977[5]
  i976.maxBounce = i977[6]
  return i976
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i978 = root || request.c( 'UnityEngine.JointDrive' )
  var i979 = data
  i978.m_PositionSpring = i979[0]
  i978.m_PositionDamper = i979[1]
  i978.m_MaximumForce = i979[2]
  i978.m_UseAcceleration = i979[3]
  return i978
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i980 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i981 = data
  i980.m_Spring = i981[0]
  i980.m_Damper = i981[1]
  return i980
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i982 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i983 = data
  i982.m_Limit = i983[0]
  i982.m_Bounciness = i983[1]
  i982.m_ContactDistance = i983[2]
  return i982
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i984 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i985 = data
  i984.m_ExtremumSlip = i985[0]
  i984.m_ExtremumValue = i985[1]
  i984.m_AsymptoteSlip = i985[2]
  i984.m_AsymptoteValue = i985[3]
  i984.m_Stiffness = i985[4]
  return i984
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i986 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i987 = data
  i986.m_LowerAngle = i987[0]
  i986.m_UpperAngle = i987[1]
  return i986
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i988 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i989 = data
  i988.m_MotorSpeed = i989[0]
  i988.m_MaximumMotorTorque = i989[1]
  return i988
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i990 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i991 = data
  i990.m_DampingRatio = i991[0]
  i990.m_Frequency = i991[1]
  i990.m_Angle = i991[2]
  return i990
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i992 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i993 = data
  i992.m_LowerTranslation = i993[0]
  i992.m_UpperTranslation = i993[1]
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i995 = data
  i994.name = i995[0]
  i994.width = i995[1]
  i994.height = i995[2]
  i994.mipmapCount = i995[3]
  i994.anisoLevel = i995[4]
  i994.filterMode = i995[5]
  i994.hdr = !!i995[6]
  i994.format = i995[7]
  i994.wrapMode = i995[8]
  i994.alphaIsTransparency = !!i995[9]
  i994.alphaSource = i995[10]
  i994.graphicsFormat = i995[11]
  i994.sRGBTexture = !!i995[12]
  i994.desiredColorSpace = i995[13]
  i994.wrapU = i995[14]
  i994.wrapV = i995[15]
  return i994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.RenderTexture"] = function (request, data, root) {
  var i996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.RenderTexture' )
  var i997 = data
  i996.name = i997[0]
  i996.width = i997[1]
  i996.height = i997[2]
  i996.anisoLevel = i997[3]
  i996.filterMode = i997[4]
  i996.hdr = !!i997[5]
  i996.colorFormat = i997[6]
  i996.depthStencilFormat = i997[7]
  i996.renderTextureFormat = i997[8]
  i996.depth = i997[9]
  i996.wrapU = i997[10]
  i996.wrapV = i997[11]
  return i996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i999 = data
  i998.name = i999[0]
  i998.index = i999[1]
  i998.startup = !!i999[2]
  return i998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i1000 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i1001 = data
  i1000.position = new pc.Vec3( i1001[0], i1001[1], i1001[2] )
  i1000.scale = new pc.Vec3( i1001[3], i1001[4], i1001[5] )
  i1000.rotation = new pc.Quat(i1001[6], i1001[7], i1001[8], i1001[9])
  return i1000
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i1002 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i1003 = data
  i1002.enabled = !!i1003[0]
  i1002.aspect = i1003[1]
  i1002.orthographic = !!i1003[2]
  i1002.orthographicSize = i1003[3]
  i1002.backgroundColor = new pc.Color(i1003[4], i1003[5], i1003[6], i1003[7])
  i1002.nearClipPlane = i1003[8]
  i1002.farClipPlane = i1003[9]
  i1002.fieldOfView = i1003[10]
  i1002.depth = i1003[11]
  i1002.clearFlags = i1003[12]
  i1002.cullingMask = i1003[13]
  i1002.rect = i1003[14]
  request.r(i1003[15], i1003[16], 0, i1002, 'targetTexture')
  i1002.usePhysicalProperties = !!i1003[17]
  i1002.focalLength = i1003[18]
  i1002.sensorSize = new pc.Vec2( i1003[19], i1003[20] )
  i1002.lensShift = new pc.Vec2( i1003[21], i1003[22] )
  i1002.gateFit = i1003[23]
  i1002.commandBufferCount = i1003[24]
  i1002.cameraType = i1003[25]
  return i1002
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i1004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i1005 = data
  i1004.name = i1005[0]
  i1004.tagId = i1005[1]
  i1004.enabled = !!i1005[2]
  i1004.isStatic = !!i1005[3]
  i1004.layer = i1005[4]
  return i1004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i1006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i1007 = data
  i1006.pivot = new pc.Vec2( i1007[0], i1007[1] )
  i1006.anchorMin = new pc.Vec2( i1007[2], i1007[3] )
  i1006.anchorMax = new pc.Vec2( i1007[4], i1007[5] )
  i1006.sizeDelta = new pc.Vec2( i1007[6], i1007[7] )
  i1006.anchoredPosition3D = new pc.Vec3( i1007[8], i1007[9], i1007[10] )
  i1006.rotation = new pc.Quat(i1007[11], i1007[12], i1007[13], i1007[14])
  i1006.scale = new pc.Vec3( i1007[15], i1007[16], i1007[17] )
  return i1006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i1008 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i1009 = data
  i1008.enabled = !!i1009[0]
  i1008.planeDistance = i1009[1]
  i1008.referencePixelsPerUnit = i1009[2]
  i1008.isFallbackOverlay = !!i1009[3]
  i1008.renderMode = i1009[4]
  i1008.renderOrder = i1009[5]
  i1008.sortingLayerName = i1009[6]
  i1008.sortingOrder = i1009[7]
  i1008.scaleFactor = i1009[8]
  request.r(i1009[9], i1009[10], 0, i1008, 'worldCamera')
  i1008.overrideSorting = !!i1009[11]
  i1008.pixelPerfect = !!i1009[12]
  i1008.targetDisplay = i1009[13]
  i1008.overridePixelPerfect = !!i1009[14]
  return i1008
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i1010 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i1011 = data
  i1010.m_UiScaleMode = i1011[0]
  i1010.m_ReferencePixelsPerUnit = i1011[1]
  i1010.m_ScaleFactor = i1011[2]
  i1010.m_ReferenceResolution = new pc.Vec2( i1011[3], i1011[4] )
  i1010.m_ScreenMatchMode = i1011[5]
  i1010.m_MatchWidthOrHeight = i1011[6]
  i1010.m_PhysicalUnit = i1011[7]
  i1010.m_FallbackScreenDPI = i1011[8]
  i1010.m_DefaultSpriteDPI = i1011[9]
  i1010.m_DynamicPixelsPerUnit = i1011[10]
  i1010.m_PresetInfoIsWorld = !!i1011[11]
  return i1010
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i1012 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i1013 = data
  i1012.m_IgnoreReversedGraphics = !!i1013[0]
  i1012.m_BlockingObjects = i1013[1]
  i1012.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i1013[2] )
  return i1012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i1014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i1015 = data
  i1014.cullTransparentMesh = !!i1015[0]
  return i1014
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i1016 = root || request.c( 'UnityEngine.UI.Image' )
  var i1017 = data
  request.r(i1017[0], i1017[1], 0, i1016, 'm_Sprite')
  i1016.m_Type = i1017[2]
  i1016.m_PreserveAspect = !!i1017[3]
  i1016.m_FillCenter = !!i1017[4]
  i1016.m_FillMethod = i1017[5]
  i1016.m_FillAmount = i1017[6]
  i1016.m_FillClockwise = !!i1017[7]
  i1016.m_FillOrigin = i1017[8]
  i1016.m_UseSpriteMesh = !!i1017[9]
  i1016.m_PixelsPerUnitMultiplier = i1017[10]
  request.r(i1017[11], i1017[12], 0, i1016, 'm_Material')
  i1016.m_Maskable = !!i1017[13]
  i1016.m_Color = new pc.Color(i1017[14], i1017[15], i1017[16], i1017[17])
  i1016.m_RaycastTarget = !!i1017[18]
  i1016.m_RaycastPadding = new pc.Vec4( i1017[19], i1017[20], i1017[21], i1017[22] )
  return i1016
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i1018 = root || request.c( 'UnityEngine.UI.Button' )
  var i1019 = data
  i1018.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i1019[0], i1018.m_OnClick)
  i1018.m_Navigation = request.d('UnityEngine.UI.Navigation', i1019[1], i1018.m_Navigation)
  i1018.m_Transition = i1019[2]
  i1018.m_Colors = request.d('UnityEngine.UI.ColorBlock', i1019[3], i1018.m_Colors)
  i1018.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i1019[4], i1018.m_SpriteState)
  i1018.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i1019[5], i1018.m_AnimationTriggers)
  i1018.m_Interactable = !!i1019[6]
  request.r(i1019[7], i1019[8], 0, i1018, 'm_TargetGraphic')
  return i1018
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i1020 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i1021 = data
  i1020.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i1021[0], i1020.m_PersistentCalls)
  return i1020
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i1022 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i1023 = data
  var i1025 = i1023[0]
  var i1024 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i1025.length; i += 1) {
    i1024.add(request.d('UnityEngine.Events.PersistentCall', i1025[i + 0]));
  }
  i1022.m_Calls = i1024
  return i1022
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i1028 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i1029 = data
  request.r(i1029[0], i1029[1], 0, i1028, 'm_Target')
  i1028.m_TargetAssemblyTypeName = i1029[2]
  i1028.m_MethodName = i1029[3]
  i1028.m_Mode = i1029[4]
  i1028.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i1029[5], i1028.m_Arguments)
  i1028.m_CallState = i1029[6]
  return i1028
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1030 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1031 = data
  request.r(i1031[0], i1031[1], 0, i1030, 'm_ObjectArgument')
  i1030.m_ObjectArgumentAssemblyTypeName = i1031[2]
  i1030.m_IntArgument = i1031[3]
  i1030.m_FloatArgument = i1031[4]
  i1030.m_StringArgument = i1031[5]
  i1030.m_BoolArgument = !!i1031[6]
  return i1030
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i1032 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i1033 = data
  i1032.m_Mode = i1033[0]
  i1032.m_WrapAround = !!i1033[1]
  request.r(i1033[2], i1033[3], 0, i1032, 'm_SelectOnUp')
  request.r(i1033[4], i1033[5], 0, i1032, 'm_SelectOnDown')
  request.r(i1033[6], i1033[7], 0, i1032, 'm_SelectOnLeft')
  request.r(i1033[8], i1033[9], 0, i1032, 'm_SelectOnRight')
  return i1032
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i1034 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i1035 = data
  i1034.m_NormalColor = new pc.Color(i1035[0], i1035[1], i1035[2], i1035[3])
  i1034.m_HighlightedColor = new pc.Color(i1035[4], i1035[5], i1035[6], i1035[7])
  i1034.m_PressedColor = new pc.Color(i1035[8], i1035[9], i1035[10], i1035[11])
  i1034.m_SelectedColor = new pc.Color(i1035[12], i1035[13], i1035[14], i1035[15])
  i1034.m_DisabledColor = new pc.Color(i1035[16], i1035[17], i1035[18], i1035[19])
  i1034.m_ColorMultiplier = i1035[20]
  i1034.m_FadeDuration = i1035[21]
  return i1034
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i1036 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i1037 = data
  request.r(i1037[0], i1037[1], 0, i1036, 'm_HighlightedSprite')
  request.r(i1037[2], i1037[3], 0, i1036, 'm_PressedSprite')
  request.r(i1037[4], i1037[5], 0, i1036, 'm_SelectedSprite')
  request.r(i1037[6], i1037[7], 0, i1036, 'm_DisabledSprite')
  return i1036
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i1038 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i1039 = data
  i1038.m_NormalTrigger = i1039[0]
  i1038.m_HighlightedTrigger = i1039[1]
  i1038.m_PressedTrigger = i1039[2]
  i1038.m_SelectedTrigger = i1039[3]
  i1038.m_DisabledTrigger = i1039[4]
  return i1038
}

Deserializers["SpriteOrientation"] = function (request, data, root) {
  var i1040 = root || request.c( 'SpriteOrientation' )
  var i1041 = data
  request.r(i1041[0], i1041[1], 0, i1040, 'targetRect')
  request.r(i1041[2], i1041[3], 0, i1040, 'targetImage')
  i1040.landscapePosition = new pc.Vec2( i1041[4], i1041[5] )
  i1040.landscapeScale = new pc.Vec3( i1041[6], i1041[7], i1041[8] )
  request.r(i1041[9], i1041[10], 0, i1040, 'landscapeSprite')
  i1040.portraitPosition = new pc.Vec2( i1041[11], i1041[12] )
  i1040.portraitScale = new pc.Vec3( i1041[13], i1041[14], i1041[15] )
  request.r(i1041[16], i1041[17], 0, i1040, 'portraitSprite')
  i1040.matchParentDimensions = !!i1041[18]
  return i1040
}

Deserializers["UnityEngine.UI.RawImage"] = function (request, data, root) {
  var i1042 = root || request.c( 'UnityEngine.UI.RawImage' )
  var i1043 = data
  request.r(i1043[0], i1043[1], 0, i1042, 'm_Texture')
  i1042.m_UVRect = UnityEngine.Rect.MinMaxRect(i1043[2], i1043[3], i1043[4], i1043[5])
  request.r(i1043[6], i1043[7], 0, i1042, 'm_Material')
  i1042.m_Maskable = !!i1043[8]
  i1042.m_Color = new pc.Color(i1043[9], i1043[10], i1043[11], i1043[12])
  i1042.m_RaycastTarget = !!i1043[13]
  i1042.m_RaycastPadding = new pc.Vec4( i1043[14], i1043[15], i1043[16], i1043[17] )
  return i1042
}

Deserializers["OrientationManager"] = function (request, data, root) {
  var i1044 = root || request.c( 'OrientationManager' )
  var i1045 = data
  request.r(i1045[0], i1045[1], 0, i1044, 'targetRect')
  i1044.landscapePosition = new pc.Vec2( i1045[2], i1045[3] )
  i1044.landscapeScale = new pc.Vec3( i1045[4], i1045[5], i1045[6] )
  i1044.portraitPosition = new pc.Vec2( i1045[7], i1045[8] )
  i1044.portraitScale = new pc.Vec3( i1045[9], i1045[10], i1045[11] )
  return i1044
}

Deserializers["Pulse"] = function (request, data, root) {
  var i1046 = root || request.c( 'Pulse' )
  var i1047 = data
  i1046.pulseSpeed = i1047[0]
  i1046.scaleAmount = i1047[1]
  return i1046
}

Deserializers["FadeBool"] = function (request, data, root) {
  var i1048 = root || request.c( 'FadeBool' )
  var i1049 = data
  i1048.fadeInOnAwake = !!i1049[0]
  i1048.duration = i1049[1]
  return i1048
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1050 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1051 = data
  i1050.m_Alpha = i1051[0]
  i1050.m_Interactable = !!i1051[1]
  i1050.m_BlocksRaycasts = !!i1051[2]
  i1050.m_IgnoreParentGroups = !!i1051[3]
  i1050.enabled = !!i1051[4]
  return i1050
}

Deserializers["HandHelper"] = function (request, data, root) {
  var i1052 = root || request.c( 'HandHelper' )
  var i1053 = data
  i1052.endCardShown = !!i1053[0]
  request.r(i1053[1], i1053[2], 0, i1052, 'handTransform')
  request.r(i1053[3], i1053[4], 0, i1052, 'gokuButton')
  request.r(i1053[5], i1053[6], 0, i1052, 'vegetaButton')
  i1052.gokuAnchoredOffset = new pc.Vec2( i1053[7], i1053[8] )
  i1052.vegetaAnchoredOffset = new pc.Vec2( i1053[9], i1053[10] )
  i1052.moveDuration = i1053[11]
  i1052.moveEase = i1053[12]
  return i1052
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i1054 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i1055 = data
  request.r(i1055[0], i1055[1], 0, i1054, 'm_FirstSelected')
  i1054.m_sendNavigationEvents = !!i1055[2]
  i1054.m_DragThreshold = i1055[3]
  return i1054
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i1056 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i1057 = data
  i1056.m_HorizontalAxis = i1057[0]
  i1056.m_VerticalAxis = i1057[1]
  i1056.m_SubmitButton = i1057[2]
  i1056.m_CancelButton = i1057[3]
  i1056.m_InputActionsPerSecond = i1057[4]
  i1056.m_RepeatDelay = i1057[5]
  i1056.m_ForceModuleActive = !!i1057[6]
  i1056.m_SendPointerHoverToParent = !!i1057[7]
  return i1056
}

Deserializers["AudioManager"] = function (request, data, root) {
  var i1058 = root || request.c( 'AudioManager' )
  var i1059 = data
  request.r(i1059[0], i1059[1], 0, i1058, 'gokuVid')
  request.r(i1059[2], i1059[3], 0, i1058, 'vegetaVid')
  request.r(i1059[4], i1059[5], 0, i1058, 'BGM')
  request.r(i1059[6], i1059[7], 0, i1058, 'okay')
  return i1058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i1060 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i1061 = data
  request.r(i1061[0], i1061[1], 0, i1060, 'clip')
  request.r(i1061[2], i1061[3], 0, i1060, 'outputAudioMixerGroup')
  i1060.playOnAwake = !!i1061[4]
  i1060.loop = !!i1061[5]
  i1060.time = i1061[6]
  i1060.volume = i1061[7]
  i1060.pitch = i1061[8]
  i1060.enabled = !!i1061[9]
  return i1060
}

Deserializers["GameManager"] = function (request, data, root) {
  var i1062 = root || request.c( 'GameManager' )
  var i1063 = data
  return i1062
}

Deserializers["CharacterManager"] = function (request, data, root) {
  var i1064 = root || request.c( 'CharacterManager' )
  var i1065 = data
  request.r(i1065[0], i1065[1], 0, i1064, 'gokuButton')
  request.r(i1065[2], i1065[3], 0, i1064, 'vegetaButton')
  request.r(i1065[4], i1065[5], 0, i1064, 'centerTarget')
  request.r(i1065[6], i1065[7], 0, i1064, 'gokuUIButton')
  request.r(i1065[8], i1065[9], 0, i1064, 'vegetaUIButton')
  i1064.slideDuration = i1065[10]
  i1064.fadeDuration = i1065[11]
  request.r(i1065[12], i1065[13], 0, i1064, 'gokuRender')
  request.r(i1065[14], i1065[15], 0, i1064, 'VegetaRender')
  i1064.gokuPortraitPos = new pc.Vec2( i1065[16], i1065[17] )
  i1064.vegetaPortraitPos = new pc.Vec2( i1065[18], i1065[19] )
  i1064.gokuLandscapePos = new pc.Vec2( i1065[20], i1065[21] )
  i1064.vegetaLandscapePos = new pc.Vec2( i1065[22], i1065[23] )
  return i1064
}

Deserializers["VideoManager"] = function (request, data, root) {
  var i1066 = root || request.c( 'VideoManager' )
  var i1067 = data
  request.r(i1067[0], i1067[1], 0, i1066, 'videoPlayer')
  request.r(i1067[2], i1067[3], 0, i1066, 'gokuClip')
  request.r(i1067[4], i1067[5], 0, i1066, 'vegetaClip')
  request.r(i1067[6], i1067[7], 0, i1066, 'gokuRenderTexture')
  request.r(i1067[8], i1067[9], 0, i1066, 'vegetaRenderTexture')
  return i1066
}

Deserializers["IterationManager"] = function (request, data, root) {
  var i1068 = root || request.c( 'IterationManager' )
  var i1069 = data
  request.r(i1069[0], i1069[1], 0, i1068, 'endCard')
  i1068.videosRequiredToEnd = i1069[2]
  i1068.iosLink = i1069[3]
  i1068.androidLink = i1069[4]
  i1068.videosPlayed = i1069[5]
  return i1068
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.VideoPlayer"] = function (request, data, root) {
  var i1070 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.VideoPlayer' )
  var i1071 = data
  i1070.enabled = !!i1071[0]
  i1070.source = i1071[1]
  request.r(i1071[2], i1071[3], 0, i1070, 'clip')
  i1070.url = i1071[4]
  i1070.playOnAwake = !!i1071[5]
  i1070.isLooping = !!i1071[6]
  i1070.renderMode = i1071[7]
  request.r(i1071[8], i1071[9], 0, i1070, 'targetTexture')
  request.r(i1071[10], i1071[11], 0, i1070, 'targetMaterialRenderer')
  i1070.targetMaterialProperty = i1071[12]
  i1070.playbackSpeed = i1071[13]
  return i1070
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1072 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1073 = data
  i1072.ambientIntensity = i1073[0]
  i1072.reflectionIntensity = i1073[1]
  i1072.ambientMode = i1073[2]
  i1072.ambientLight = new pc.Color(i1073[3], i1073[4], i1073[5], i1073[6])
  i1072.ambientSkyColor = new pc.Color(i1073[7], i1073[8], i1073[9], i1073[10])
  i1072.ambientGroundColor = new pc.Color(i1073[11], i1073[12], i1073[13], i1073[14])
  i1072.ambientEquatorColor = new pc.Color(i1073[15], i1073[16], i1073[17], i1073[18])
  i1072.fogColor = new pc.Color(i1073[19], i1073[20], i1073[21], i1073[22])
  i1072.fogEndDistance = i1073[23]
  i1072.fogStartDistance = i1073[24]
  i1072.fogDensity = i1073[25]
  i1072.fog = !!i1073[26]
  request.r(i1073[27], i1073[28], 0, i1072, 'skybox')
  i1072.fogMode = i1073[29]
  var i1075 = i1073[30]
  var i1074 = []
  for(var i = 0; i < i1075.length; i += 1) {
    i1074.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1075[i + 0]) );
  }
  i1072.lightmaps = i1074
  i1072.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1073[31], i1072.lightProbes)
  i1072.lightmapsMode = i1073[32]
  i1072.mixedBakeMode = i1073[33]
  i1072.environmentLightingMode = i1073[34]
  i1072.ambientProbe = new pc.SphericalHarmonicsL2(i1073[35])
  i1072.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i1073[36])
  i1072.useReferenceAmbientProbe = !!i1073[37]
  request.r(i1073[38], i1073[39], 0, i1072, 'customReflection')
  request.r(i1073[40], i1073[41], 0, i1072, 'defaultReflection')
  i1072.defaultReflectionMode = i1073[42]
  i1072.defaultReflectionResolution = i1073[43]
  i1072.sunLightObjectId = i1073[44]
  i1072.pixelLightCount = i1073[45]
  i1072.defaultReflectionHDR = !!i1073[46]
  i1072.hasLightDataAsset = !!i1073[47]
  i1072.hasManualGenerate = !!i1073[48]
  return i1072
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1079 = data
  request.r(i1079[0], i1079[1], 0, i1078, 'lightmapColor')
  request.r(i1079[2], i1079[3], 0, i1078, 'lightmapDirection')
  return i1078
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1080 = root || new UnityEngine.LightProbes()
  var i1081 = data
  return i1080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i1088 = root || new pc.UnityMaterial()
  var i1089 = data
  i1088.name = i1089[0]
  request.r(i1089[1], i1089[2], 0, i1088, 'shader')
  i1088.renderQueue = i1089[3]
  i1088.enableInstancing = !!i1089[4]
  var i1091 = i1089[5]
  var i1090 = []
  for(var i = 0; i < i1091.length; i += 1) {
    i1090.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i1091[i + 0]) );
  }
  i1088.floatParameters = i1090
  var i1093 = i1089[6]
  var i1092 = []
  for(var i = 0; i < i1093.length; i += 1) {
    i1092.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i1093[i + 0]) );
  }
  i1088.colorParameters = i1092
  var i1095 = i1089[7]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 1) {
    i1094.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i1095[i + 0]) );
  }
  i1088.vectorParameters = i1094
  var i1097 = i1089[8]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i1097[i + 0]) );
  }
  i1088.textureParameters = i1096
  var i1099 = i1089[9]
  var i1098 = []
  for(var i = 0; i < i1099.length; i += 1) {
    i1098.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i1099[i + 0]) );
  }
  i1088.materialFlags = i1098
  return i1088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i1102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i1103 = data
  i1102.name = i1103[0]
  i1102.value = i1103[1]
  return i1102
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i1106 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i1107 = data
  i1106.name = i1107[0]
  i1106.value = new pc.Color(i1107[1], i1107[2], i1107[3], i1107[4])
  return i1106
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i1111 = data
  i1110.name = i1111[0]
  i1110.value = new pc.Vec4( i1111[1], i1111[2], i1111[3], i1111[4] )
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i1114 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i1115 = data
  i1114.name = i1115[0]
  request.r(i1115[1], i1115[2], 0, i1114, 'value')
  return i1114
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i1118 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i1119 = data
  i1118.name = i1119[0]
  i1118.enabled = !!i1119[1]
  return i1118
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1120 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1121 = data
  var i1123 = i1121[0]
  var i1122 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1123.length; i += 1) {
    i1122.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1123[i + 0]));
  }
  i1120.ShaderCompilationErrors = i1122
  i1120.name = i1121[1]
  i1120.guid = i1121[2]
  var i1125 = i1121[3]
  var i1124 = []
  for(var i = 0; i < i1125.length; i += 1) {
    i1124.push( i1125[i + 0] );
  }
  i1120.shaderDefinedKeywords = i1124
  var i1127 = i1121[4]
  var i1126 = []
  for(var i = 0; i < i1127.length; i += 1) {
    i1126.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1127[i + 0]) );
  }
  i1120.passes = i1126
  var i1129 = i1121[5]
  var i1128 = []
  for(var i = 0; i < i1129.length; i += 1) {
    i1128.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1129[i + 0]) );
  }
  i1120.usePasses = i1128
  var i1131 = i1121[6]
  var i1130 = []
  for(var i = 0; i < i1131.length; i += 1) {
    i1130.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1131[i + 0]) );
  }
  i1120.defaultParameterValues = i1130
  request.r(i1121[7], i1121[8], 0, i1120, 'unityFallbackShader')
  i1120.readDepth = !!i1121[9]
  i1120.isCreatedByShaderGraph = !!i1121[10]
  i1120.compiled = !!i1121[11]
  return i1120
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1134 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1135 = data
  i1134.shaderName = i1135[0]
  i1134.errorMessage = i1135[1]
  return i1134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1140 = root || new pc.UnityShaderPass()
  var i1141 = data
  i1140.id = i1141[0]
  i1140.subShaderIndex = i1141[1]
  i1140.name = i1141[2]
  i1140.passType = i1141[3]
  i1140.grabPassTextureName = i1141[4]
  i1140.usePass = !!i1141[5]
  i1140.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[6], i1140.zTest)
  i1140.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[7], i1140.zWrite)
  i1140.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[8], i1140.culling)
  i1140.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1141[9], i1140.blending)
  i1140.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1141[10], i1140.alphaBlending)
  i1140.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[11], i1140.colorWriteMask)
  i1140.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[12], i1140.offsetUnits)
  i1140.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[13], i1140.offsetFactor)
  i1140.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[14], i1140.stencilRef)
  i1140.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[15], i1140.stencilReadMask)
  i1140.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1141[16], i1140.stencilWriteMask)
  i1140.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1141[17], i1140.stencilOp)
  i1140.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1141[18], i1140.stencilOpFront)
  i1140.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1141[19], i1140.stencilOpBack)
  var i1143 = i1141[20]
  var i1142 = []
  for(var i = 0; i < i1143.length; i += 1) {
    i1142.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1143[i + 0]) );
  }
  i1140.tags = i1142
  var i1145 = i1141[21]
  var i1144 = []
  for(var i = 0; i < i1145.length; i += 1) {
    i1144.push( i1145[i + 0] );
  }
  i1140.passDefinedKeywords = i1144
  var i1147 = i1141[22]
  var i1146 = []
  for(var i = 0; i < i1147.length; i += 1) {
    i1146.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1147[i + 0]) );
  }
  i1140.passDefinedKeywordGroups = i1146
  var i1149 = i1141[23]
  var i1148 = []
  for(var i = 0; i < i1149.length; i += 1) {
    i1148.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1149[i + 0]) );
  }
  i1140.variants = i1148
  var i1151 = i1141[24]
  var i1150 = []
  for(var i = 0; i < i1151.length; i += 1) {
    i1150.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1151[i + 0]) );
  }
  i1140.excludedVariants = i1150
  i1140.hasDepthReader = !!i1141[25]
  return i1140
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1152 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1153 = data
  i1152.val = i1153[0]
  i1152.name = i1153[1]
  return i1152
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1154 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1155 = data
  i1154.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1155[0], i1154.src)
  i1154.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1155[1], i1154.dst)
  i1154.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1155[2], i1154.op)
  return i1154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1157 = data
  i1156.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1157[0], i1156.pass)
  i1156.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1157[1], i1156.fail)
  i1156.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1157[2], i1156.zFail)
  i1156.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1157[3], i1156.comp)
  return i1156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1160 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1161 = data
  i1160.name = i1161[0]
  i1160.value = i1161[1]
  return i1160
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1164 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1165 = data
  var i1167 = i1165[0]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 1) {
    i1166.push( i1167[i + 0] );
  }
  i1164.keywords = i1166
  i1164.hasDiscard = !!i1165[1]
  return i1164
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1171 = data
  i1170.passId = i1171[0]
  i1170.subShaderIndex = i1171[1]
  var i1173 = i1171[2]
  var i1172 = []
  for(var i = 0; i < i1173.length; i += 1) {
    i1172.push( i1173[i + 0] );
  }
  i1170.keywords = i1172
  i1170.vertexProgram = i1171[3]
  i1170.fragmentProgram = i1171[4]
  i1170.exportedForWebGl2 = !!i1171[5]
  i1170.readDepth = !!i1171[6]
  return i1170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1176 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1177 = data
  request.r(i1177[0], i1177[1], 0, i1176, 'shader')
  i1176.pass = i1177[2]
  return i1176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1180 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1181 = data
  i1180.name = i1181[0]
  i1180.type = i1181[1]
  i1180.value = new pc.Vec4( i1181[2], i1181[3], i1181[4], i1181[5] )
  i1180.textureValue = i1181[6]
  i1180.shaderPropertyFlag = i1181[7]
  return i1180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1183 = data
  i1182.name = i1183[0]
  request.r(i1183[1], i1183[2], 0, i1182, 'texture')
  i1182.aabb = i1183[3]
  i1182.vertices = i1183[4]
  i1182.triangles = i1183[5]
  i1182.textureRect = UnityEngine.Rect.MinMaxRect(i1183[6], i1183[7], i1183[8], i1183[9])
  i1182.packedRect = UnityEngine.Rect.MinMaxRect(i1183[10], i1183[11], i1183[12], i1183[13])
  i1182.border = new pc.Vec4( i1183[14], i1183[15], i1183[16], i1183[17] )
  i1182.transparency = i1183[18]
  i1182.bounds = i1183[19]
  i1182.pixelsPerUnit = i1183[20]
  i1182.textureWidth = i1183[21]
  i1182.textureHeight = i1183[22]
  i1182.nativeSize = new pc.Vec2( i1183[23], i1183[24] )
  i1182.pivot = new pc.Vec2( i1183[25], i1183[26] )
  i1182.textureRectOffset = new pc.Vec2( i1183[27], i1183[28] )
  return i1182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.VideoClip"] = function (request, data, root) {
  var i1184 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.VideoClip' )
  var i1185 = data
  i1184.name = i1185[0]
  i1184.width = i1185[1]
  i1184.height = i1185[2]
  i1184.frameRate = i1185[3]
  i1184.frameCount = System.UInt64(i1185[4])
  return i1184
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1186 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1187 = data
  i1186.name = i1187[0]
  return i1186
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1189 = data
  i1188.name = i1189[0]
  i1188.bytes64 = i1189[1]
  i1188.data = i1189[2]
  return i1188
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1190 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1191 = data
  i1190.useSafeMode = !!i1191[0]
  i1190.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1191[1], i1190.safeModeOptions)
  i1190.timeScale = i1191[2]
  i1190.unscaledTimeScale = i1191[3]
  i1190.useSmoothDeltaTime = !!i1191[4]
  i1190.maxSmoothUnscaledTime = i1191[5]
  i1190.rewindCallbackMode = i1191[6]
  i1190.showUnityEditorReport = !!i1191[7]
  i1190.logBehaviour = i1191[8]
  i1190.drawGizmos = !!i1191[9]
  i1190.defaultRecyclable = !!i1191[10]
  i1190.defaultAutoPlay = i1191[11]
  i1190.defaultUpdateType = i1191[12]
  i1190.defaultTimeScaleIndependent = !!i1191[13]
  i1190.defaultEaseType = i1191[14]
  i1190.defaultEaseOvershootOrAmplitude = i1191[15]
  i1190.defaultEasePeriod = i1191[16]
  i1190.defaultAutoKill = !!i1191[17]
  i1190.defaultLoopType = i1191[18]
  i1190.debugMode = !!i1191[19]
  i1190.debugStoreTargetId = !!i1191[20]
  i1190.showPreviewPanel = !!i1191[21]
  i1190.storeSettingsLocation = i1191[22]
  i1190.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1191[23], i1190.modules)
  i1190.createASMDEF = !!i1191[24]
  i1190.showPlayingTweens = !!i1191[25]
  i1190.showPausedTweens = !!i1191[26]
  return i1190
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1192 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1193 = data
  i1192.logBehaviour = i1193[0]
  i1192.nestedTweenFailureBehaviour = i1193[1]
  return i1192
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1194 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1195 = data
  i1194.showPanel = !!i1195[0]
  i1194.audioEnabled = !!i1195[1]
  i1194.physicsEnabled = !!i1195[2]
  i1194.physics2DEnabled = !!i1195[3]
  i1194.spriteEnabled = !!i1195[4]
  i1194.uiEnabled = !!i1195[5]
  i1194.textMeshProEnabled = !!i1195[6]
  i1194.tk2DEnabled = !!i1195[7]
  i1194.deAudioEnabled = !!i1195[8]
  i1194.deUnityExtendedEnabled = !!i1195[9]
  i1194.epoOutlineEnabled = !!i1195[10]
  return i1194
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1196 = root || request.c( 'TMPro.TMP_Settings' )
  var i1197 = data
  i1196.m_enableWordWrapping = !!i1197[0]
  i1196.m_enableKerning = !!i1197[1]
  i1196.m_enableExtraPadding = !!i1197[2]
  i1196.m_enableTintAllSprites = !!i1197[3]
  i1196.m_enableParseEscapeCharacters = !!i1197[4]
  i1196.m_EnableRaycastTarget = !!i1197[5]
  i1196.m_GetFontFeaturesAtRuntime = !!i1197[6]
  i1196.m_missingGlyphCharacter = i1197[7]
  i1196.m_warningsDisabled = !!i1197[8]
  request.r(i1197[9], i1197[10], 0, i1196, 'm_defaultFontAsset')
  i1196.m_defaultFontAssetPath = i1197[11]
  i1196.m_defaultFontSize = i1197[12]
  i1196.m_defaultAutoSizeMinRatio = i1197[13]
  i1196.m_defaultAutoSizeMaxRatio = i1197[14]
  i1196.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1197[15], i1197[16] )
  i1196.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1197[17], i1197[18] )
  i1196.m_autoSizeTextContainer = !!i1197[19]
  i1196.m_IsTextObjectScaleStatic = !!i1197[20]
  var i1199 = i1197[21]
  var i1198 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1199.length; i += 2) {
  request.r(i1199[i + 0], i1199[i + 1], 1, i1198, '')
  }
  i1196.m_fallbackFontAssets = i1198
  i1196.m_matchMaterialPreset = !!i1197[22]
  request.r(i1197[23], i1197[24], 0, i1196, 'm_defaultSpriteAsset')
  i1196.m_defaultSpriteAssetPath = i1197[25]
  i1196.m_enableEmojiSupport = !!i1197[26]
  i1196.m_MissingCharacterSpriteUnicode = i1197[27]
  i1196.m_defaultColorGradientPresetsPath = i1197[28]
  request.r(i1197[29], i1197[30], 0, i1196, 'm_defaultStyleSheet')
  i1196.m_StyleSheetsResourcePath = i1197[31]
  request.r(i1197[32], i1197[33], 0, i1196, 'm_leadingCharacters')
  request.r(i1197[34], i1197[35], 0, i1196, 'm_followingCharacters')
  i1196.m_UseModernHangulLineBreakingRules = !!i1197[36]
  return i1196
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1202 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1203 = data
  i1202.hashCode = i1203[0]
  request.r(i1203[1], i1203[2], 0, i1202, 'material')
  i1202.materialHashCode = i1203[3]
  request.r(i1203[4], i1203[5], 0, i1202, 'spriteSheet')
  var i1205 = i1203[6]
  var i1204 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1205.length; i += 1) {
    i1204.add(request.d('TMPro.TMP_Sprite', i1205[i + 0]));
  }
  i1202.spriteInfoList = i1204
  var i1207 = i1203[7]
  var i1206 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1207.length; i += 2) {
  request.r(i1207[i + 0], i1207[i + 1], 1, i1206, '')
  }
  i1202.fallbackSpriteAssets = i1206
  i1202.m_Version = i1203[8]
  i1202.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1203[9], i1202.m_FaceInfo)
  var i1209 = i1203[10]
  var i1208 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1209.length; i += 1) {
    i1208.add(request.d('TMPro.TMP_SpriteCharacter', i1209[i + 0]));
  }
  i1202.m_SpriteCharacterTable = i1208
  var i1211 = i1203[11]
  var i1210 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1211.length; i += 1) {
    i1210.add(request.d('TMPro.TMP_SpriteGlyph', i1211[i + 0]));
  }
  i1202.m_SpriteGlyphTable = i1210
  return i1202
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1214 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1215 = data
  i1214.name = i1215[0]
  i1214.hashCode = i1215[1]
  i1214.unicode = i1215[2]
  i1214.pivot = new pc.Vec2( i1215[3], i1215[4] )
  request.r(i1215[5], i1215[6], 0, i1214, 'sprite')
  i1214.id = i1215[7]
  i1214.x = i1215[8]
  i1214.y = i1215[9]
  i1214.width = i1215[10]
  i1214.height = i1215[11]
  i1214.xOffset = i1215[12]
  i1214.yOffset = i1215[13]
  i1214.xAdvance = i1215[14]
  i1214.scale = i1215[15]
  return i1214
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1218 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1219 = data
  i1218.m_FaceIndex = i1219[0]
  i1218.m_FamilyName = i1219[1]
  i1218.m_StyleName = i1219[2]
  i1218.m_PointSize = i1219[3]
  i1218.m_Scale = i1219[4]
  i1218.m_UnitsPerEM = i1219[5]
  i1218.m_LineHeight = i1219[6]
  i1218.m_AscentLine = i1219[7]
  i1218.m_CapLine = i1219[8]
  i1218.m_MeanLine = i1219[9]
  i1218.m_Baseline = i1219[10]
  i1218.m_DescentLine = i1219[11]
  i1218.m_SuperscriptOffset = i1219[12]
  i1218.m_SuperscriptSize = i1219[13]
  i1218.m_SubscriptOffset = i1219[14]
  i1218.m_SubscriptSize = i1219[15]
  i1218.m_UnderlineOffset = i1219[16]
  i1218.m_UnderlineThickness = i1219[17]
  i1218.m_StrikethroughOffset = i1219[18]
  i1218.m_StrikethroughThickness = i1219[19]
  i1218.m_TabWidth = i1219[20]
  return i1218
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1222 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1223 = data
  i1222.m_Name = i1223[0]
  i1222.m_HashCode = i1223[1]
  i1222.m_ElementType = i1223[2]
  i1222.m_Unicode = i1223[3]
  i1222.m_GlyphIndex = i1223[4]
  i1222.m_Scale = i1223[5]
  return i1222
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1226 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1227 = data
  request.r(i1227[0], i1227[1], 0, i1226, 'sprite')
  i1226.m_Index = i1227[2]
  i1226.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1227[3], i1226.m_Metrics)
  i1226.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1227[4], i1226.m_GlyphRect)
  i1226.m_Scale = i1227[5]
  i1226.m_AtlasIndex = i1227[6]
  i1226.m_ClassDefinitionType = i1227[7]
  return i1226
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1228 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1229 = data
  i1228.m_Width = i1229[0]
  i1228.m_Height = i1229[1]
  i1228.m_HorizontalBearingX = i1229[2]
  i1228.m_HorizontalBearingY = i1229[3]
  i1228.m_HorizontalAdvance = i1229[4]
  return i1228
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1230 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1231 = data
  i1230.m_X = i1231[0]
  i1230.m_Y = i1231[1]
  i1230.m_Width = i1231[2]
  i1230.m_Height = i1231[3]
  return i1230
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1232 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1233 = data
  var i1235 = i1233[0]
  var i1234 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1235.length; i += 1) {
    i1234.add(request.d('TMPro.TMP_Style', i1235[i + 0]));
  }
  i1232.m_StyleList = i1234
  return i1232
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1238 = root || request.c( 'TMPro.TMP_Style' )
  var i1239 = data
  i1238.m_Name = i1239[0]
  i1238.m_HashCode = i1239[1]
  i1238.m_OpeningDefinition = i1239[2]
  i1238.m_ClosingDefinition = i1239[3]
  i1238.m_OpeningTagArray = i1239[4]
  i1238.m_ClosingTagArray = i1239[5]
  i1238.m_OpeningTagUnicodeArray = i1239[6]
  i1238.m_ClosingTagUnicodeArray = i1239[7]
  return i1238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1240 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1241 = data
  var i1243 = i1241[0]
  var i1242 = []
  for(var i = 0; i < i1243.length; i += 1) {
    i1242.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1243[i + 0]) );
  }
  i1240.files = i1242
  i1240.componentToPrefabIds = i1241[1]
  return i1240
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1247 = data
  i1246.path = i1247[0]
  request.r(i1247[1], i1247[2], 0, i1246, 'unityObject')
  return i1246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1248 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1249 = data
  var i1251 = i1249[0]
  var i1250 = []
  for(var i = 0; i < i1251.length; i += 1) {
    i1250.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1251[i + 0]) );
  }
  i1248.scriptsExecutionOrder = i1250
  var i1253 = i1249[1]
  var i1252 = []
  for(var i = 0; i < i1253.length; i += 1) {
    i1252.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1253[i + 0]) );
  }
  i1248.sortingLayers = i1252
  var i1255 = i1249[2]
  var i1254 = []
  for(var i = 0; i < i1255.length; i += 1) {
    i1254.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1255[i + 0]) );
  }
  i1248.cullingLayers = i1254
  i1248.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1249[3], i1248.timeSettings)
  i1248.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1249[4], i1248.physicsSettings)
  i1248.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1249[5], i1248.physics2DSettings)
  i1248.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1249[6], i1248.qualitySettings)
  i1248.enableRealtimeShadows = !!i1249[7]
  i1248.enableAutoInstancing = !!i1249[8]
  i1248.enableDynamicBatching = !!i1249[9]
  i1248.lightmapEncodingQuality = i1249[10]
  i1248.desiredColorSpace = i1249[11]
  var i1257 = i1249[12]
  var i1256 = []
  for(var i = 0; i < i1257.length; i += 1) {
    i1256.push( i1257[i + 0] );
  }
  i1248.allTags = i1256
  return i1248
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1260 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1261 = data
  i1260.name = i1261[0]
  i1260.value = i1261[1]
  return i1260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1264 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1265 = data
  i1264.id = i1265[0]
  i1264.name = i1265[1]
  i1264.value = i1265[2]
  return i1264
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1268 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1269 = data
  i1268.id = i1269[0]
  i1268.name = i1269[1]
  return i1268
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1271 = data
  i1270.fixedDeltaTime = i1271[0]
  i1270.maximumDeltaTime = i1271[1]
  i1270.timeScale = i1271[2]
  i1270.maximumParticleTimestep = i1271[3]
  return i1270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1272 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1273 = data
  i1272.gravity = new pc.Vec3( i1273[0], i1273[1], i1273[2] )
  i1272.defaultSolverIterations = i1273[3]
  i1272.bounceThreshold = i1273[4]
  i1272.autoSyncTransforms = !!i1273[5]
  i1272.autoSimulation = !!i1273[6]
  var i1275 = i1273[7]
  var i1274 = []
  for(var i = 0; i < i1275.length; i += 1) {
    i1274.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1275[i + 0]) );
  }
  i1272.collisionMatrix = i1274
  return i1272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1278 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1279 = data
  i1278.enabled = !!i1279[0]
  i1278.layerId = i1279[1]
  i1278.otherLayerId = i1279[2]
  return i1278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1280 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1281 = data
  request.r(i1281[0], i1281[1], 0, i1280, 'material')
  i1280.gravity = new pc.Vec2( i1281[2], i1281[3] )
  i1280.positionIterations = i1281[4]
  i1280.velocityIterations = i1281[5]
  i1280.velocityThreshold = i1281[6]
  i1280.maxLinearCorrection = i1281[7]
  i1280.maxAngularCorrection = i1281[8]
  i1280.maxTranslationSpeed = i1281[9]
  i1280.maxRotationSpeed = i1281[10]
  i1280.baumgarteScale = i1281[11]
  i1280.baumgarteTOIScale = i1281[12]
  i1280.timeToSleep = i1281[13]
  i1280.linearSleepTolerance = i1281[14]
  i1280.angularSleepTolerance = i1281[15]
  i1280.defaultContactOffset = i1281[16]
  i1280.autoSimulation = !!i1281[17]
  i1280.queriesHitTriggers = !!i1281[18]
  i1280.queriesStartInColliders = !!i1281[19]
  i1280.callbacksOnDisable = !!i1281[20]
  i1280.reuseCollisionCallbacks = !!i1281[21]
  i1280.autoSyncTransforms = !!i1281[22]
  var i1283 = i1281[23]
  var i1282 = []
  for(var i = 0; i < i1283.length; i += 1) {
    i1282.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1283[i + 0]) );
  }
  i1280.collisionMatrix = i1282
  return i1280
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1287 = data
  i1286.enabled = !!i1287[0]
  i1286.layerId = i1287[1]
  i1286.otherLayerId = i1287[2]
  return i1286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1288 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1289 = data
  var i1291 = i1289[0]
  var i1290 = []
  for(var i = 0; i < i1291.length; i += 1) {
    i1290.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1291[i + 0]) );
  }
  i1288.qualityLevels = i1290
  var i1293 = i1289[1]
  var i1292 = []
  for(var i = 0; i < i1293.length; i += 1) {
    i1292.push( i1293[i + 0] );
  }
  i1288.names = i1292
  i1288.shadows = i1289[2]
  i1288.anisotropicFiltering = i1289[3]
  i1288.antiAliasing = i1289[4]
  i1288.lodBias = i1289[5]
  i1288.shadowCascades = i1289[6]
  i1288.shadowDistance = i1289[7]
  i1288.shadowmaskMode = i1289[8]
  i1288.shadowProjection = i1289[9]
  i1288.shadowResolution = i1289[10]
  i1288.softParticles = !!i1289[11]
  i1288.softVegetation = !!i1289[12]
  i1288.activeColorSpace = i1289[13]
  i1288.desiredColorSpace = i1289[14]
  i1288.masterTextureLimit = i1289[15]
  i1288.maxQueuedFrames = i1289[16]
  i1288.particleRaycastBudget = i1289[17]
  i1288.pixelLightCount = i1289[18]
  i1288.realtimeReflectionProbes = !!i1289[19]
  i1288.shadowCascade2Split = i1289[20]
  i1288.shadowCascade4Split = new pc.Vec3( i1289[21], i1289[22], i1289[23] )
  i1288.streamingMipmapsActive = !!i1289[24]
  i1288.vSyncCount = i1289[25]
  i1288.asyncUploadBufferSize = i1289[26]
  i1288.asyncUploadTimeSlice = i1289[27]
  i1288.billboardsFaceCameraPosition = !!i1289[28]
  i1288.shadowNearPlaneOffset = i1289[29]
  i1288.streamingMipmapsMemoryBudget = i1289[30]
  i1288.maximumLODLevel = i1289[31]
  i1288.streamingMipmapsAddAllCameras = !!i1289[32]
  i1288.streamingMipmapsMaxLevelReduction = i1289[33]
  i1288.streamingMipmapsRenderersPerFrame = i1289[34]
  i1288.resolutionScalingFixedDPIFactor = i1289[35]
  i1288.streamingMipmapsMaxFileIORequests = i1289[36]
  i1288.currentQualityLevel = i1289[37]
  return i1288
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Textures.RenderTexture":{"name":0,"width":1,"height":2,"anisoLevel":3,"filterMode":4,"hdr":5,"colorFormat":6,"depthStencilFormat":7,"renderTextureFormat":8,"depth":9,"wrapU":10,"wrapV":11},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"enabled":0,"aspect":1,"orthographic":2,"orthographicSize":3,"backgroundColor":4,"nearClipPlane":8,"farClipPlane":9,"fieldOfView":10,"depth":11,"clearFlags":12,"cullingMask":13,"rect":14,"targetTexture":15,"usePhysicalProperties":17,"focalLength":18,"sensorSize":19,"lensShift":21,"gateFit":23,"commandBufferCount":24,"cameraType":25},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"enabled":0,"planeDistance":1,"referencePixelsPerUnit":2,"isFallbackOverlay":3,"renderMode":4,"renderOrder":5,"sortingLayerName":6,"sortingOrder":7,"scaleFactor":8,"worldCamera":9,"overrideSorting":11,"pixelPerfect":12,"targetDisplay":13,"overridePixelPerfect":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.VideoPlayer":{"enabled":0,"source":1,"clip":2,"url":4,"playOnAwake":5,"isLooping":6,"renderMode":7,"targetTexture":8,"targetMaterialRenderer":10,"targetMaterialProperty":12,"playbackSpeed":13},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"isCreatedByShaderGraph":10,"compiled":11},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.VideoClip":{"name":0,"width":1,"height":2,"frameRate":3,"frameCount":4},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableDynamicBatching":9,"lightmapEncodingQuality":10,"desiredColorSpace":11,"allTags":12},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37}}

Deserializers.requiredComponents = {"42":[43],"44":[43],"45":[43],"46":[43],"47":[43],"48":[43],"49":[50],"51":[1],"52":[53],"54":[53],"55":[53],"56":[53],"57":[53],"58":[53],"59":[53],"60":[61],"62":[61],"63":[61],"64":[61],"65":[61],"66":[61],"67":[61],"68":[61],"69":[61],"70":[61],"71":[61],"72":[61],"73":[61],"74":[1],"75":[76],"77":[78],"79":[78],"4":[3],"80":[9],"81":[82],"83":[1],"84":[85],"86":[3],"87":[76,3],"88":[3,8],"89":[3],"90":[8,3],"91":[76],"92":[8,3],"93":[3],"94":[95],"96":[95],"97":[95],"98":[3],"99":[3],"7":[4],"9":[8,3],"100":[3],"6":[4],"101":[3],"102":[3],"103":[3],"104":[3],"105":[3],"106":[3],"107":[3],"108":[3],"109":[3],"15":[8,3],"110":[3],"111":[3],"112":[3],"113":[3],"114":[8,3],"115":[3],"116":[23],"117":[23],"24":[23],"118":[23],"119":[1],"120":[1]}

Deserializers.types = ["UnityEngine.Transform","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","UnityEngine.Sprite","UnityEngine.UI.Button","CharacterManager","UnityEngine.MonoBehaviour","SpriteOrientation","UnityEngine.UI.RawImage","UnityEngine.RenderTexture","OrientationManager","IterationManager","Pulse","FadeBool","UnityEngine.CanvasGroup","HandHelper","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","AudioManager","UnityEngine.AudioSource","UnityEngine.AudioClip","GameManager","UnityEngine.GameObject","VideoManager","UnityEngine.Video.VideoPlayer","UnityEngine.Video.VideoClip","UnityEngine.Shader","UnityEngine.Texture2D","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_FontAsset","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.Material","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.SkinnedMeshRenderer","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Rigidbody","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.MeshRenderer","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","StarSparkle","UnityEngine.U2D.Animation.SpriteSkin","UnityEngine.SpriteRenderer","UnityEngine.U2D.PixelPerfectCamera","UnityEngine.U2D.SpriteShapeController","UnityEngine.U2D.SpriteShapeRenderer","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TextMeshProUGUI","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","Unity.VisualScripting.ScriptMachine","Unity.VisualScripting.StateMachine","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster"]

Deserializers.unityVersion = "2023.1.0f1";

Deserializers.productName = "DBSquadraActionClips";

Deserializers.lunaInitializationTime = "10/31/2025 06:16:37";

Deserializers.lunaDaysRunning = "3.0";

Deserializers.lunaVersion = "6.3.0";

Deserializers.lunaSHA = "7c1090235e749b60367a931fd9d8e53ca14842b9";

Deserializers.creativeName = "TestBuild";

Deserializers.lunaAppID = "34133";

Deserializers.projectId = "505e2c2a029c2004db30560df02687b9";

Deserializers.packagesInfo = "com.unity.textmeshpro: 3.0.6\ncom.unity.timeline: 1.8.2\ncom.unity.ugui: 1.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "1806";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4029";

Deserializers.runtimeAnalysisExcludedModules = "physics3d, physics2d, particle-system, prefabs, mecanim-wasm";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isReferenceAmbientProbeBaked = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.2DProject";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 28;

Deserializers.linearColorSpace = false;

Deserializers.buildID = "2e036161-9a45-498a-9644-b861a8705c02";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"]],[["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"],["$BurstDirectCallInitializer","Initialize"]],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

