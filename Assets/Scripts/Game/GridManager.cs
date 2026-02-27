using UnityEngine;

public class GridManager : MonoBehaviour
{
    public GameObject tilePrefab;
    public Transform gridParent;
    
    // As per the mockup
    private int[,] levels = new int[,] {
        { 3, 7, 2, 5 },
        { 1, 8, 4, 6 },
        { 9, 2, 7, 3 },
        { 5, 4, 1, 8 },
        { 6, 3, 5, 2 }
    };

    private void Start()
    {
        GenerateGrid();
    }

    private void GenerateGrid()
    {
        int rows = levels.GetLength(0);
        int cols = levels.GetLength(1);

        for (int r = 0; r < rows; r++)
        {
            for (int c = 0; c < cols; c++)
            {
                int val = levels[r, c];
                GameObject t = Instantiate(tilePrefab, gridParent);
                Tile tileComp = t.GetComponent<Tile>();
                tileComp.Initialize(val, r, c);
                
                // Add to game manager
                GameManager.Instance?.RegisterTile(tileComp);
            }
        }
    }
}
