import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function App() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Belum Download');

  const downloadFile = async () => {
    setProgress(0);
    setStatus('Downloading...');

    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve =>
        setTimeout(resolve, 500)
      );

      setProgress(i);
    }

    setStatus('Download Selesai');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Download File Async
      </Text>

      <Text style={styles.progressText}>
        Progress : {progress}%
      </Text>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress}%` }
          ]}
        />
      </View>

      <Text style={styles.status}>
        Status : {status}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={downloadFile}
      >
        <Text style={styles.buttonText}>
          Download File
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  progressText: {
    fontSize: 18,
    marginBottom: 10,
  },

  progressBar: {
    height: 20,
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },

  progressFill: {
    height: '100%',
    backgroundColor: 'green',
  },

  status: {
    fontSize: 18,
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
});