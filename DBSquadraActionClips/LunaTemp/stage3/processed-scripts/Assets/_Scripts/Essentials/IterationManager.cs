using UnityEngine;
using Luna.Unity;

public class IterationManager : MonoBehaviour
{
    [Header("References")]
    [SerializeField] private GameObject endCard; // assign in Inspector

    [LunaPlaygroundField("End after how many videos?", 1, "Playable Settings")]
    [SerializeField] private int videosRequiredToEnd = 2;
    // can be set to 1 or 2 in Luna Playground

    [Header("Store Links")]
    [SerializeField] private string iosLink;
    [SerializeField] private string androidLink;

    [SerializeField] private int videosPlayed = 0;

    private void Awake()
    {
        if (endCard != null)
            endCard.SetActive(false);

        // subscribe to video events
        if (VideoManager.Instance != null)
            VideoManager.Instance.OnVideoEndEvent += HandleVideoEnd;
    }

    private void OnDestroy()
    {
        if (VideoManager.Instance != null)
            VideoManager.Instance.OnVideoEndEvent -= HandleVideoEnd;
    }

    private void HandleVideoEnd(CharacterType character)
    {
        videosPlayed++;

        Debug.Log($"[IterationManager] Video ended for {character}. Total played: {videosPlayed}");

        if (videosPlayed >= videosRequiredToEnd)
            ShowEndCard();
    }

    public void ShowEndCard()
    {
        if (endCard != null && !endCard.activeSelf)
        {
            endCard.SetActive(true);
            HandHelper.Instance.endGame();
            Debug.Log("[IterationManager] End card activated.");
        }
    }

    public void AppstoreLink()
    {
        Playable.InstallFullGame(iosLink, androidLink);
    }
}
