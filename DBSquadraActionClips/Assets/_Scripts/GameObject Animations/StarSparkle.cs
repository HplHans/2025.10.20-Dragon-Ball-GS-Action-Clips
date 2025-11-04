using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;


[RequireComponent(typeof(Image))]

public class StarSparkle : MonoBehaviour
{
    [Header("Scale Settings")]
    [SerializeField] private float scaleVariance = 0.2f; // +/- relative to original scale
    [SerializeField] private float scaleDuration = 0.8f;

    [Header("Rotation Settings")]
    [SerializeField] private float rotationAngle = 15f;
    [SerializeField] private float rotationDuration = 1f;

    [Header("Fade Settings")]
    [SerializeField] private float minAlpha = 0.5f;
    [SerializeField] private float maxAlpha = 1f;
    [SerializeField] private float fadeDuration = 1f;

    private Image image;
    private Vector3 originalScale;
    private float randomOffset;

    private void Awake()
    {
        image = GetComponent<Image>();
        originalScale = transform.localScale;

        // Introduce a small random offset for timing to desynchronize multiple stars
        randomOffset = Random.Range(0f, 0.5f);

        PlaySparkle();
    }

    private void PlaySparkle()
    {
        // Scale pulse
        float minScale = originalScale.x * (1 - scaleVariance);
        float maxScale = originalScale.x * (1 + scaleVariance);

        transform.DOScale(maxScale, scaleDuration)
                 .SetLoops(-1, LoopType.Yoyo)
                 .SetEase(Ease.InOutSine)
                 .SetDelay(randomOffset)
                 .From(minScale);

        // Rotation pulse
        transform.DORotate(new Vector3(0, 0, rotationAngle), rotationDuration)
                 .SetLoops(-1, LoopType.Yoyo)
                 .SetEase(Ease.InOutSine)
                 .SetDelay(randomOffset);

        // Fade pulse
        image.DOFade(maxAlpha, fadeDuration)
             .SetLoops(-1, LoopType.Yoyo)
             .SetEase(Ease.InOutSine)
             .SetDelay(randomOffset)
             .From(minAlpha);
    }
}
