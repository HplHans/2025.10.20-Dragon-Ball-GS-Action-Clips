using UnityEngine;
using UnityEngine.Video;

public class VideoManager : MonoBehaviour
{
    public static VideoManager Instance { get; private set; }

    [Header("Video Player (Disabled on Start)")]
    [SerializeField] private VideoPlayer videoPlayer;

    [Header("Video Clips")]
    [SerializeField] private VideoClip gokuClip;
    [SerializeField] private VideoClip vegetaClip;

    [Header("Render Textures")]
    [SerializeField] private RenderTexture gokuRenderTexture;
    [SerializeField] private RenderTexture vegetaRenderTexture;

    private CharacterType currentCharacter;

    //OnVideoEnd event
    public event System.Action<CharacterType> OnVideoEndEvent;


    public void videoTest()
    {
        if (videoPlayer != null)
        {
            videoPlayer.gameObject.SetActive(true);
            //gokuRender.SetActive(true);
            videoPlayer.Play();
        }
    }

    private void Awake()
    {
        // Singleton setup
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;

        if (videoPlayer != null)
        {
            videoPlayer.playOnAwake = false;
        }
    }

    private void Start()
    {
        Instance = this;
        videoPlayer.loopPointReached += OnVideoEnd;
    }

    /// <summary>
    /// Assigns the correct clip and render texture to the shared VideoPlayer.
    /// Called during the slide tween phase.
    /// </summary>
    public void AssignVideo(CharacterType type)
    {
        currentCharacter = type;

        switch (type)
        {
            case CharacterType.Goku:
                videoPlayer.clip = gokuClip;
                videoPlayer.targetTexture = gokuRenderTexture;
                break;

            case CharacterType.Vegeta:
                videoPlayer.clip = vegetaClip;
                videoPlayer.targetTexture = vegetaRenderTexture;
                break;
        }

        Debug.Log($"[VideoManager] Assigned video for {type}");
    }

    /// <summary>
    /// Enables and plays the currently assigned video.
    /// Called after tween finishes.
    /// </summary>
    public void PlayVideo()
    {
        if (videoPlayer == null)
        {
            Debug.LogError("[VideoManager] VideoPlayer missing!");
            return;
        }

        if (videoPlayer.clip == null)
        {
            Debug.LogError("[VideoManager] No clip assigned!");
            return;
        }

        videoPlayer.gameObject.SetActive(true);
        videoPlayer.Play();

        Debug.Log($"[VideoManager] Playing video: {videoPlayer.clip.name}");
    }

    /// <summary>
    /// Stops the current video playback.
    /// </summary>
    public void StopVideo()
    {
        if (videoPlayer != null && videoPlayer.isPlaying)
            videoPlayer.Stop();
    }

    public void OnVideoEnd(VideoPlayer vp)
    {
        Debug.Log($"[VideoManager] Video ended for {currentCharacter}");

        switch (currentCharacter)
        {
            case CharacterType.Goku:
                gokuRenderTexture.Release();
                CharacterManager.Instance.DisableRender(CharacterType.Goku);
                break;

            case CharacterType.Vegeta:
                vegetaRenderTexture.Release();
                CharacterManager.Instance.DisableRender(CharacterType.Vegeta);
                break;
        }

        OnVideoEndEvent?.Invoke(currentCharacter);
    }


}

public enum CharacterType
{
    Goku,
    Vegeta
}


