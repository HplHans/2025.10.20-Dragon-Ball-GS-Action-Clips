using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Pulse : MonoBehaviour
{
    [SerializeField] private float pulseSpeed = 1f;  // How fast the pulse happens
    [SerializeField] private float scaleAmount = 0.05f; // How much bigger/smaller it gets

    private Vector3 originalScale;
    private float timer;


    void Awake()
    {
        originalScale = transform.localScale;
    }

    void Update()
    {
        timer += Time.deltaTime * pulseSpeed;
        float scale = 1 + Mathf.Sin(timer) * scaleAmount;
        transform.localScale = originalScale * scale;
    }
}
