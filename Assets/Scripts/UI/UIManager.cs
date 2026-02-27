using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;

public class UIManager : MonoBehaviour
{
    [Header("Panels")]
    public GameObject splashMenuPanel;
    public GameObject gameplayPanel;
    public GameObject victoryPanel;
    public GameObject gameOverPanel;
    
    [Header("UI Texts")]
    public Text scoreText;
    public Text timeText;
    public Text comboText;

    private void Start()
    {
        ShowSplash();
    }

    private void Update()
    {
        if (GameManager.Instance != null && gameplayPanel.activeSelf)
        {
            scoreText.text = GameManager.Instance.currentScore.ToString();
            timeText.text = GameManager.Instance.remainingTime.ToString("F0") + "s";
            
            if (GameManager.Instance.currentCombo > 0)
                comboText.text = GameManager.Instance.currentCombo + "x Combo";
            else
                comboText.text = "";
        }
    }

    public void ShowSplash()
    { // Reset panels
        gameplayPanel.SetActive(false);
        victoryPanel.SetActive(false);
        gameOverPanel.SetActive(false);
        splashMenuPanel.SetActive(true);
    }

    public void StartGame()
    {
        splashMenuPanel.SetActive(false);
        gameplayPanel.SetActive(true);
        // Start playing World theme if needed
        AudioManager.Instance?.PlayWorldMusic(0); 
    }

    public void ShowVictory()
    {
        gameplayPanel.SetActive(false);
        victoryPanel.SetActive(true);
    }

    public void ShowGameOver()
    {
        gameplayPanel.SetActive(false);
        gameOverPanel.SetActive(true);
    }
}
