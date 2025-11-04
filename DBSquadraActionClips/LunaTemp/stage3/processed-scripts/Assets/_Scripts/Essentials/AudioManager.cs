using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class AudioManager : MonoBehaviour
{
    [Header("Audio Sources")]
    [SerializeField] private AudioSource gokuVid;   // plays one clip only
    [SerializeField] private AudioSource vegetaVid;   // plays one clip only
    [SerializeField] private AudioSource BGM;    // plays one clip only
    [SerializeField] private AudioSource okay;    // plays one clip only


    private bool hasPlayedBGM = false;

    public static AudioManager Instance { get; private set; }

    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;
    }


    private void Update()
    {
        // Detect first tap anywhere on screen
        if (!hasPlayedBGM && Input.GetMouseButtonDown(0))
        {
            PlayBGM();
        }
    }

    public void PlayBGM()
    {
        if (hasPlayedBGM)
            return;

        if (BGM != null && BGM != null)
        {
            BGM.Play();
            hasPlayedBGM = true;
        }
    }

    public void PlayOK()
    {
        okay.Play();
    }

    public void PlayGoku()
    {
        gokuVid.Play();
    }

    public void PlayVegeta()
    {
        vegetaVid.Play();
    }
}
