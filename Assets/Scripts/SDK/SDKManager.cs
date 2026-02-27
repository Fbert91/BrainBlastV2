using UnityEngine;
using Firebase;
using Firebase.Analytics;
using Firebase.Crashlytics;
using System;

public class SDKManager : MonoBehaviour
{
    public static SDKManager Instance;
    public string initialMaxSdkKey = "YOUR_MAX_SDK_KEY"; // Placeholder - Since no real SDK key was provided, keeping it as a parameter

    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;
        DontDestroyOnLoad(gameObject);
        
        // Optimize target framerate for smooth gaming experience
        Application.targetFrameRate = 60;
        
        InitializeFirebase();
    }

    private void InitializeFirebase()
    {
        FirebaseApp.CheckAndFixDependenciesAsync().ContinueWith(task => {
            var dependencyStatus = task.Result;
            if (dependencyStatus == DependencyStatus.Available)
            {
                // Create and hold a reference to your FirebaseApp,
                // where app is a Firebase.FirebaseApp property of your application class.
                FirebaseApp app = FirebaseApp.DefaultInstance;

                // When this property is set to true, Crashlytics will report all
                // uncaught exceptions as fatal events. This is the recommended behavior.
                Crashlytics.ReportUncaughtExceptionsAsFatal = true;
                
                FirebaseAnalytics.SetAnalyticsCollectionEnabled(true);
                
                // Set the default user property for testing tracking
                FirebaseAnalytics.LogEvent(FirebaseAnalytics.EventLogin);
                Debug.Log("Firebase successfully initialized.");
                
                // Initialize AppLovin AFTER Firebase for better tracking flow if needed.
                InitializeAppLovin();
            }
            else
            {
                Debug.LogError(String.Format(
                  "Could not resolve all Firebase dependencies: {0}", dependencyStatus));
            }
        });
    }

    private void InitializeAppLovin()
    {
        MaxSdkCallbacks.OnSdkInitializedEvent += (MaxSdkBase.SdkConfiguration sdkConfiguration) => {
            // AppLovin SDK is initialized, start loading ads
            Debug.Log("AppLovin MAX SDK initialized");
            
            // AppLovin MAX initializations can go here 
            // example: InitializeInterstitialAds();
        };

        MaxSdk.SetSdkKey(initialMaxSdkKey);
        MaxSdk.InitializeSdk();
    }
    
    // Helper functionality for logging
    public void LogLevelStart(int levelIndex) {
        FirebaseAnalytics.LogEvent(FirebaseAnalytics.EventLevelStart, new Parameter(FirebaseAnalytics.ParameterLevel, levelIndex));
    }
    
    public void LogLevelCompleted(int levelIndex, int score) {
        FirebaseAnalytics.LogEvent(FirebaseAnalytics.EventLevelEnd, new Parameter(FirebaseAnalytics.ParameterLevel, levelIndex), new Parameter(FirebaseAnalytics.ParameterScore, score));
    }
}
