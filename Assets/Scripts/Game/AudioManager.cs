using UnityEngine;
using UnityEngine.Audio;
using System.Collections;

public class AudioManager : MonoBehaviour
{
    public static AudioManager Instance;

    [Header("Background Music")]
    public AudioClip[] worldThemes;   // 0=Garden 1=Ocean 2=Mountain 3=Space 4=Crystal
    public AudioMixerGroup musicMixer;

    [Header("Sound Effects")]
    public AudioClip sfxTileTap;
    public AudioClip sfxTileDeselect;
    public AudioClip sfxMatch;
    public AudioClip sfxCombo;
    public AudioClip sfxPerfectClear;
    public AudioClip sfxWrongSum;
    public AudioClip sfxVictory;
    public AudioClip sfxGameOver;
    public AudioClip sfxStarEarn;
    public AudioClip sfxButtonClick;

    [Header("Volume")]
    [Range(0,1)] public float musicVolume = 0.6f;
    [Range(0,1)] public float sfxVolume   = 0.9f;

    private AudioSource _musicSource;
    private AudioSource _sfxSource;
    private int _currentWorld = -1;

    void Awake()
    {
        if (Instance != null) { Destroy(gameObject); return; }
        Instance = this;
        DontDestroyOnLoad(gameObject);

        _musicSource = gameObject.AddComponent<AudioSource>();
        _musicSource.loop   = true;
        _musicSource.volume = musicVolume;
        _musicSource.outputAudioMixerGroup = musicMixer;

        _sfxSource = gameObject.AddComponent<AudioSource>();
        _sfxSource.volume = sfxVolume;
    }

    public void PlayWorldMusic(int worldIndex)
    {
        if (worldIndex == _currentWorld) return;
        _currentWorld = worldIndex;
        if (worldThemes == null || worldIndex >= worldThemes.Length) return;

        StartCoroutine(CrossFadeMusic(worldThemes[worldIndex], 1.2f));
    }

    IEnumerator CrossFadeMusic(AudioClip newClip, float fadeDuration)
    {
        float t = 0;
        while (t < fadeDuration)
        {
            t += Time.deltaTime;
            _musicSource.volume = Mathf.Lerp(musicVolume, 0, t / fadeDuration);
            yield return null;
        }
        _musicSource.clip = newClip;
        _musicSource.Play();
        t = 0;
        while (t < fadeDuration)
        {
            t += Time.deltaTime;
            _musicSource.volume = Mathf.Lerp(0, musicVolume, t / fadeDuration);
            yield return null;
        }
    }

    public void PlayTileTap()        => _sfxSource.PlayOneShot(sfxTileTap,      sfxVolume);
    public void PlayTileDeselect()   => _sfxSource.PlayOneShot(sfxTileDeselect, sfxVolume);
    public void PlayMatch()          => _sfxSource.PlayOneShot(sfxMatch,        sfxVolume);
    public void PlayCombo()          => _sfxSource.PlayOneShot(sfxCombo,        sfxVolume);
    public void PlayPerfectClear()   => _sfxSource.PlayOneShot(sfxPerfectClear, sfxVolume);
    public void PlayWrongSum()       => _sfxSource.PlayOneShot(sfxWrongSum,     sfxVolume * 0.8f);
    public void PlayVictory()        => StartCoroutine(PlayVictorySequence());
    public void PlayGameOver()       => _sfxSource.PlayOneShot(sfxGameOver,     sfxVolume);
    public void PlayStarEarn()       => _sfxSource.PlayOneShot(sfxStarEarn,     sfxVolume);
    public void PlayButtonClick()    => _sfxSource.PlayOneShot(sfxButtonClick,  sfxVolume * 0.6f);

    IEnumerator PlayVictorySequence()
    {
        float t = 0;
        while (t < 0.5f) { t += Time.deltaTime; _musicSource.volume = Mathf.Lerp(musicVolume,0.1f,t/0.5f); yield return null; }
        _sfxSource.PlayOneShot(sfxVictory, sfxVolume);
        yield return new WaitForSeconds(0.4f); PlayStarEarn();
        yield return new WaitForSeconds(0.4f); PlayStarEarn();
        yield return new WaitForSeconds(0.4f); PlayStarEarn();
    }

    public void SetMusicVolume(float v) { musicVolume = v; _musicSource.volume = v; }
    public void SetSFXVolume(float v)   { sfxVolume   = v; }
    public void MuteAll(bool mute)      { AudioListener.volume = mute ? 0 : 1; }
}
