using UnityEngine;

[ExecuteAlways]
public class OrientationManager : MonoBehaviour
{
    [Header("References")]
    [SerializeField] private RectTransform targetRect; // assign your BG GameObject here (with RectTransform)

    [Header("Landscape Settings")]
    [SerializeField] private Vector2 landscapePosition = new Vector2(-28f, 148f);
    [SerializeField] private Vector3 landscapeScale = new Vector3(2.27283f, 1.39197f, 1.029071f);

    [Header("Portrait Settings")]
    [SerializeField] private Vector2 portraitPosition = new Vector2(137f, 22f);
    [SerializeField] private Vector3 portraitScale = new Vector3(2.382409f, 1.027469f, 0.7595983f);

    private bool isLandscape;

    private void Awake()
    {
        if (targetRect == null)
            targetRect = GetComponent<RectTransform>();

        ApplyOrientation(IsLandscape());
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
        }
        else
        {
            targetRect.anchoredPosition = portraitPosition;
            targetRect.localScale = portraitScale;
        }
    }
}
