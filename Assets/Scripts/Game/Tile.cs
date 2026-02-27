using UnityEngine;
using UnityEngine.UI;

public class Tile : MonoBehaviour
{
    public int value;
    public int row, col;
    public bool isSelected;
    public bool isCleared;

    private Button btn;
    private Text textComponent;

    public void Initialize(int v, int r, int c)
    {
        value = v;
        row = r;
        col = c;
        btn = GetComponent<Button>();
        textComponent = GetComponentInChildren<Text>();
        
        btn.onClick.AddListener(OnClick);
        
        UpdateUI();
    }

    private void OnClick()
    {
        GameManager.Instance.TileTapped(this);
    }

    public void Select()
    {
        isSelected = true;
        UpdateUI();
    }

    public void Deselect()
    {
        isSelected = false;
        UpdateUI();
    }

    public void Clear()
    {
        isCleared = true;
        isSelected = false;
        btn.interactable = false;
        gameObject.SetActive(false); // Hide the tile
    }

    private void UpdateUI()
    {
        if (textComponent != null)
            textComponent.text = value.ToString();
            
        // Assuming we update color based on selection state via an Image component
        var img = GetComponent<Image>();
        if (img != null)
        {
            if (isSelected)
            {
                img.color = Color.white; // Or a specific selected color
            }
            else
            {
                img.color = new Color(0.8f, 0.8f, 0.8f); // Default off color
            }
        }
    }
}
