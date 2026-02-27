using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System.Linq;

public class GameManager : MonoBehaviour
{
    public static GameManager Instance;

    public int targetSum = 10;
    public int currentScore = 0;
    public int currentCombo = 0;
    public float remainingTime = 60f;
    
    private List<Tile> selectedTiles = new List<Tile>();
    private List<Tile> allTiles = new List<Tile>();

    private void Awake()
    {
        Instance = this;
    }

    private void Update()
    {
        if (remainingTime > 0)
        {
            remainingTime -= Time.deltaTime;
            if (remainingTime <= 0)
            {
                GameOver();
            }
        }
    }

    public void RegisterTile(Tile tile)
    {
        allTiles.Add(tile);
    }

    public void TileTapped(Tile tile)
    {
        if (tile.isCleared) return;
        
        if (selectedTiles.Contains(tile))
        {
            selectedTiles.Remove(tile);
            tile.Deselect();
            AudioManager.Instance?.PlayTileDeselect();
        }
        else
        {
            selectedTiles.Add(tile);
            tile.Select();
            AudioManager.Instance?.PlayTileTap();
            CheckSum();
        }
    }

    private void CheckSum()
    {
        int sum = selectedTiles.Sum(t => t.value);

        if (sum == targetSum)
        {
            if (selectedTiles.Count >= 2)
            {
                int gained = 100 + (selectedTiles.Count - 2) * 50;
                currentScore += gained;
                currentCombo += 1;
                
                foreach (var t in selectedTiles)
                {
                    t.Clear();
                }
                
                selectedTiles.Clear();
                AudioManager.Instance?.PlayMatch();

                if (allTiles.All(t => t.isCleared))
                {
                    Victory();
                }
            }
        }
        else if (sum > targetSum)
        {
            // Wrong sum logic
            foreach (var t in selectedTiles)
            {
                t.Deselect();
            }
            selectedTiles.Clear();
            AudioManager.Instance?.PlayWrongSum();
            currentCombo = 0; // Break combo
        }
    }

    private void Victory()
    {
        remainingTime = 0;
        AudioManager.Instance?.PlayVictory();
        SDKManager.Instance?.LogLevelCompleted(1, currentScore); // Demo
        Debug.Log("Victory! Score: " + currentScore);
    }

    private void GameOver()
    {
        remainingTime = 0;
        AudioManager.Instance?.PlayGameOver();
        Debug.Log("Game Over!");
    }
}
