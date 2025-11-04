using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using DG.Tweening;
using UnityEngine.UI;

public class FadeBool : MonoBehaviour
{
    [SerializeField] private bool fadeInOnAwake = false;
    [SerializeField] private float duration = 0.5f;

    private CanvasGroup canvasGroup;
    private Image uiImage;
    private SpriteRenderer spriteRenderer;
    private Vector3 originalPosition;

    private bool hasFadedIn = false; //prevents repeat fades

    private void Awake()
    {
        originalPosition = transform.localPosition;

        canvasGroup = GetComponent<CanvasGroup>();
        uiImage = GetComponent<Image>();
        spriteRenderer = GetComponent<SpriteRenderer>();

        if (fadeInOnAwake)
            FadeInward();
    }

    public void FadeInward()
    {
        if (hasFadedIn) return; //stop re-triggering

        if (canvasGroup != null)
        {
            canvasGroup.alpha = 0;
            canvasGroup.DOFade(1f, duration);
        }

        hasFadedIn = true; //mark as faded
    }
}
