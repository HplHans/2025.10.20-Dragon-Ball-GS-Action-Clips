using UnityEngine;
using DG.Tweening;

public class HandHelper : MonoBehaviour
{
    public static HandHelper Instance;

    [Header("References")]
    [SerializeField] private RectTransform handTransform;
    [SerializeField] private RectTransform gokuButton;
    [SerializeField] private RectTransform vegetaButton;

    [Header("Anchored Offsets (relative to button)")]
    [SerializeField] private Vector2 gokuAnchoredOffset = new Vector2(153f, -251f);
    [SerializeField] private Vector2 vegetaAnchoredOffset = new Vector2(155f, -192f);


    [Header("Animation Settings")]
    [SerializeField] private float moveDuration = 0.5f;
    [SerializeField] private Ease moveEase = Ease.InOutQuad;

    public bool endCardShown;

    private CharacterType currentTarget = CharacterType.Goku; // start pointing to Goku by default
    private Tween moveTween;

    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;

        if (handTransform == null)
            handTransform = GetComponent<RectTransform>();
    }

    private void Start()
    {
        // Start pointing at Goku by default
        MoveToTarget(currentTarget, instant: true);
    }

    /// <summary>
    /// Moves the hand to the target character button.
    /// </summary>
    public void MoveToTarget(CharacterType type, bool instant = false)
    {
        if (handTransform == null) return;

        RectTransform target = (type == CharacterType.Goku) ? gokuButton : vegetaButton;
        if (target == null) return;

        // Choose offset
        Vector2 offset = (type == CharacterType.Goku) ? gokuAnchoredOffset : vegetaAnchoredOffset;

        // Calculate target anchored position + offset
        Vector2 finalAnchoredPos = target.anchoredPosition + offset;

        moveTween?.Kill();

        if (instant)
        {
            handTransform.anchoredPosition = finalAnchoredPos;
        }
        else
        {
            moveTween = handTransform.DOAnchorPos(finalAnchoredPos, moveDuration).SetEase(moveEase);
        }

        currentTarget = type;
    }

    /// <summary>
    /// Hides the hand helper (when a button is pressed).
    /// </summary>
    public void HideHand()
    {
        gameObject.SetActive(false);
    }

    /// <summary>
    /// Shows the hand helper and moves to the next character's button.
    /// </summary>
    public void ShowHandAfterReturn(CharacterType lastPressed)
    {
        if (endCardShown) return;

        if (!endCardShown)
        {
            // Swap target
            CharacterType nextTarget = (lastPressed == CharacterType.Goku) ? CharacterType.Vegeta : CharacterType.Goku;

            gameObject.SetActive(true);
            MoveToTarget(nextTarget);
        }
    }

    public void endGame()
    {
        endCardShown = true;
    }
}
