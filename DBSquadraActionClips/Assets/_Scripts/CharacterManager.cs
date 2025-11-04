using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;

public class CharacterManager : MonoBehaviour
{
    [Header("UI References")]
    [SerializeField] private RectTransform gokuButton;
    [SerializeField] private RectTransform vegetaButton;
    [SerializeField] private RectTransform centerTarget;
    [SerializeField] private Button gokuUIButton;
    [SerializeField] private Button vegetaUIButton;


    [Header("Tween Settings")]
    [SerializeField] private float slideDuration = 2.5f;
    [SerializeField] private float fadeDuration = 2.0f;

    [Header("Video Renders")]
    [SerializeField] private GameObject gokuRender;
    [SerializeField] private GameObject VegetaRender;

    [Header("Portrait Positions")]
    [SerializeField] private Vector2 gokuPortraitPos;
    [SerializeField] private Vector2 vegetaPortraitPos;

    [Header("Landscape Positions")]
    [SerializeField] private Vector2 gokuLandscapePos;
    [SerializeField] private Vector2 vegetaLandscapePos;


    private bool isLandscape;
    private Vector2 gokuCurrentPos;
    private Vector2 vegetaCurrentPos;


    private CanvasGroup gokuCanvasGroup;
    private CanvasGroup vegetaCanvasGroup;

    public static CharacterManager Instance { get; private set; }


    private void Awake()
    {
        Instance = this;

        // Store original positions for reset or replay logic
        isLandscape = Screen.width > Screen.height;
        UpdateCurrentPositions();


        // Ensure CanvasGroups exist for fading
        gokuCanvasGroup = gokuButton.GetComponent<CanvasGroup>();
        vegetaCanvasGroup = vegetaButton.GetComponent<CanvasGroup>();

        if (gokuCanvasGroup == null)
            gokuCanvasGroup = gokuButton.gameObject.AddComponent<CanvasGroup>();
        if (vegetaCanvasGroup == null)
            vegetaCanvasGroup = vegetaButton.gameObject.AddComponent<CanvasGroup>();

        gokuUIButton = gokuButton.GetComponent<Button>();
        vegetaUIButton = vegetaButton.GetComponent<Button>();

    }

    private void Update()
    {
        bool currentLandscape = Screen.width > Screen.height;
        if (currentLandscape != isLandscape)
        {
            isLandscape = currentLandscape;
            UpdateCurrentPositions();
            Debug.Log($"[CharacterManager] Orientation changed. Updated button positions.");
        }
    }

    private void UpdateCurrentPositions()
    {
        gokuCurrentPos = isLandscape ? gokuLandscapePos : gokuPortraitPos;
        vegetaCurrentPos = isLandscape ? vegetaLandscapePos : vegetaPortraitPos;
    }



    // --------------------------------------------------------------
    // GOKU
    // --------------------------------------------------------------

    public void GokuSlide()
    {
        // Step 1: Disable Vegeta's button immediately
        vegetaUIButton.gameObject.SetActive(false);

        // Assign Goku's video to the VideoManager
        VideoManager.Instance.AssignVideo(CharacterType.Goku);

        //Play okay sound (Power up)
        AudioManager.Instance.PlayOK();

        // Move and fade out Goku button to center
        gokuButton.DOAnchorPos(centerTarget.anchoredPosition, slideDuration)
            .SetEase(Ease.InOutQuad);

        HandHelper.Instance.HideHand();

        gokuCanvasGroup.DOFade(0f, fadeDuration)
            .SetEase(Ease.OutQuad)
            .OnComplete(() =>
            {
                gokuRender.SetActive(true);
                GokuPlay();
            });

        Debug.Log("[CharacterManager] Goku is sliding to center...");
    }

    private void GokuPlay()
    {
        VideoManager.Instance.PlayVideo();
        AudioManager.Instance.PlayGoku();
        Debug.Log("[CharacterManager] Goku video playing.");
    }

    // --------------------------------------------------------------
    // VEGETA
    // --------------------------------------------------------------

    public void VegetaSlide()
    {
        // Step 1: Disable Goku's button immediately
        gokuUIButton.gameObject.SetActive(false);

        // Assign Vegeta's video to the VideoManager
        VideoManager.Instance.AssignVideo(CharacterType.Vegeta);

        //Play okay sound (Power up)
        AudioManager.Instance.PlayOK();

        // Move and fade out Vegeta button to center
        vegetaButton.DOAnchorPos(centerTarget.anchoredPosition, slideDuration)
            .SetEase(Ease.InOutQuad);

        HandHelper.Instance.HideHand();

        vegetaCanvasGroup.DOFade(0f, fadeDuration)
            .SetEase(Ease.OutQuad)
            .OnComplete(() =>
            {
                VegetaRender.SetActive(true);
                VegetaPlay();
            });

        Debug.Log("[CharacterManager] Vegeta is sliding to center...");
    }

    private void VegetaPlay()
    {
        VideoManager.Instance.PlayVideo();
        AudioManager.Instance.PlayVegeta();
        Debug.Log("[CharacterManager] Vegeta video playing.");
    }

    // --------------------------------------------------------------
    // Optional: Reset (for testing or replay)
    // --------------------------------------------------------------

    public void ResetButtons()
    {
        // Ensure current positions reflect latest orientation
        UpdateCurrentPositions();

        gokuButton.anchoredPosition = gokuCurrentPos;
        vegetaButton.anchoredPosition = vegetaCurrentPos;

        gokuCanvasGroup.alpha = 1f;
        vegetaCanvasGroup.alpha = 1f;
    }

    public void DisableRender(CharacterType type)
    {
        switch (type)
        {
            case CharacterType.Goku:
                gokuRender.SetActive(false);
                break;

            case CharacterType.Vegeta:
                VegetaRender.SetActive(false);
                break;
        }

        // Slide back and re-enable buttons
        ReturnButtonToOrigin(type);
    }

    public void ReturnButtonToOrigin(CharacterType type)
    {
        RectTransform targetButton = (type == CharacterType.Goku) ? gokuButton : vegetaButton;
        RectTransform otherButton = (type == CharacterType.Goku) ? vegetaButton : gokuButton;
        CanvasGroup targetCanvas = (type == CharacterType.Goku) ? gokuCanvasGroup : vegetaCanvasGroup;
        CanvasGroup otherCanvas = (type == CharacterType.Goku) ? vegetaCanvasGroup : gokuCanvasGroup;
        Vector3 targetOriginal = (type == CharacterType.Goku) ? gokuCurrentPos : vegetaCurrentPos;


        Button targetBtn = targetButton.GetComponent<Button>();
        Button otherBtn = otherButton.GetComponent<Button>();

        // Make sure other button is hidden until slide completes
        otherButton.gameObject.SetActive(false);

        // Move pressed button back visibly
        targetButton.DOAnchorPos(targetOriginal, slideDuration)
            .SetEase(Ease.InOutQuad)
            .OnStart(() =>
            {
                // Make sure pressed button fades in for visibility
                targetCanvas.alpha = 0f;
                targetCanvas.DOFade(1f, fadeDuration);
            })
            .OnComplete(() =>
            {
                // Reactivate the other button once slide finishes
                otherButton.gameObject.SetActive(true);
                otherCanvas.alpha = 0f;
                otherCanvas.DOFade(1f, fadeDuration);

                // Re-enable button interactions
                targetBtn.interactable = false; // keep pressed one disabled
                otherBtn.interactable = true;

                //Re-enable Hand
                HandHelper.Instance.ShowHandAfterReturn(type);


                Debug.Log($"[CharacterManager] {type} returned; {otherButton.name} reactivated.");
            });
    }



}
