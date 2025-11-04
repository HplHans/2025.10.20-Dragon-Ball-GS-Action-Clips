using UnityEngine;
using UnityEngine.UI;

[ExecuteAlways]
public class SpriteOrientation : MonoBehaviour
{
    [Header("References")]
    [SerializeField] private RectTransform targetRect; // your UI element with RectTransform
    [SerializeField] private Image targetImage;        // optional: only needed if you want to swap sprites

    [Header("Landscape Settings")]
    [SerializeField] private Vector2 landscapePosition;
    [SerializeField] private Vector3 landscapeScale = Vector3.one;
    [SerializeField] private Sprite landscapeSprite;

    [Header("Portrait Settings")]
    [SerializeField] private Vector2 portraitPosition;
    [SerializeField] private Vector3 portraitScale = Vector3.one;
    [SerializeField] private Sprite portraitSprite;

    [Header("Layout Settings")]
    [SerializeField] private bool matchParentDimensions = false;


    private bool isLandscape;

    private void Awake()
    {
        if (targetRect == null)
            targetRect = GetComponent<RectTransform>();

        if (targetImage == null)
            targetImage = GetComponent<Image>();

        ApplyOrientation(IsLandscape());

        if (matchParentDimensions)
            MatchParentRect();

    }

    private void Update()
    {
        bool currentLandscape = IsLandscape();
        if (currentLandscape != isLandscape)
        {
            ApplyOrientation(currentLandscape);
            isLandscape = currentLandscape;
        }
    }

    private bool IsLandscape()
    {
        return Screen.width > Screen.height;
    }

    private void ApplyOrientation(bool landscape)
    {
        if (targetRect == null) return;

        if (landscape)
        {
            targetRect.anchoredPosition = landscapePosition;
            targetRect.localScale = landscapeScale;

            if (targetImage != null && landscapeSprite != null)
                targetImage.sprite = landscapeSprite;
        }
        else
        {
            targetRect.anchoredPosition = portraitPosition;
            targetRect.localScale = portraitScale;

            if (targetImage != null && portraitSprite != null)
                targetImage.sprite = portraitSprite;
        }

        if (matchParentDimensions)
            MatchParentRect();


#if UNITY_EDITOR
        UnityEditor.EditorUtility.SetDirty(targetRect);
        if (targetImage != null) UnityEditor.EditorUtility.SetDirty(targetImage);
#endif
    }

    private void MatchParentRect()
    {
        if (targetRect == null || targetRect.parent == null)
            return;

        RectTransform parentRect = targetRect.parent as RectTransform;
        if (parentRect == null)
            return;

        // Match anchors to stretch fully
        targetRect.anchorMin = Vector2.zero;
        targetRect.anchorMax = Vector2.one;
        targetRect.offsetMin = Vector2.zero;
        targetRect.offsetMax = Vector2.zero;
        targetRect.localScale = Vector3.one;
        targetRect.localPosition = Vector3.zero;

        Debug.Log($"[SpriteOrientation] {name} matched to parent dimensions ({parentRect.name}).");
    }

}
