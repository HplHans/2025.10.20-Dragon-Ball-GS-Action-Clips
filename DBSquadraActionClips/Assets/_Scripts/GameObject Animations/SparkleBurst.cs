using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using DG.Tweening;

public class SparkleBurst : MonoBehaviour
{
    [Header("Sparkle Settings")]
    [SerializeField] private RectTransform sparkleParent;
    [SerializeField] private Sprite[] sparkleSprites; // drag 3 sprites here
    [SerializeField] private int sparkleCount = 3;

    public void PlayBurst()
    {
        if (sparkleSprites == null || sparkleSprites.Length == 0)
        {
            Debug.LogError("Confetti sprites not assigned!");
            return;
        }

        for (int i = 0; i < sparkleCount; i++)
        {
            // Create UI Image
            GameObject piece = new GameObject("SparklePiece", typeof(RectTransform), typeof(UnityEngine.UI.Image));
            piece.transform.SetParent(sparkleParent, false);

            var img = piece.GetComponent<UnityEngine.UI.Image>();
            img.sprite = sparkleSprites[Random.Range(0, sparkleSprites.Length)];

            RectTransform rt = piece.GetComponent<RectTransform>();
            rt.sizeDelta = new Vector2(24, 24); // made a bit bigger
            rt.anchoredPosition = Vector2.zero;

            // Random explosion direction
            Vector2 randomDir = Random.insideUnitCircle.normalized * Random.Range(80f, 80f);

            // Position tween
            rt.DOAnchorPos(randomDir, 1.5f).SetEase(Ease.OutCubic);

            // Rotation tween
            rt.DORotate(new Vector3(0, 0, Random.Range(0, 720f)), 1.5f, RotateMode.FastBeyond360);

            // Scale tween (static now, no color change)
            rt.DOScale(Random.Range(0.8f, 1.4f), 1.5f);

            Destroy(piece, 1.2f);
        }
    }
}
