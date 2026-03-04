import { supabase } from '@/lib/supabaseClient';
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import {
  Alert,
  Button,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function CreateGroupScreen() {
  const [storeName, setStoreName] = useState('');
  const [dishName, setDishName] = useState('');
  const [budgetMin, setBudgetMin] = useState('');
  const [budgetMax, setBudgetMax] = useState('');
  const [maxPeople, setMaxPeople] = useState('');

  // 用 Date 对象保存真实时间
  const [meetDate, setMeetDate] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  const [loading, setLoading] = useState(false);

  const onChangeDate = (event: DateTimePickerEvent, date?: Date) => {
    if (event.type === 'dismissed') {
      setShowPicker(false);
      return;
    }
    if (date) {
      setMeetDate(date);
    }
    // 安卓选择完就关，iOS 用确认
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
  };

  const handleCreate = async () => {
    if (!storeName || !maxPeople || !meetDate) {
      Alert.alert('提示', '店名、人数、时间是必填的');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from('groups').insert({
        store_name: storeName,
        dish_name: dishName || null,
        budget_min: budgetMin ? Number(budgetMin) : null,
        budget_max: budgetMax ? Number(budgetMax) : null,
        max_people: Number(maxPeople),
        current_people: 1,
        // 转成 ISO 字符串，数据库才能识别
        meet_time: meetDate.toISOString(),
      });

      if (error) {
        console.error(error);
        Alert.alert('错误', error.message);
      } else {
        Alert.alert('成功', '饭搭子已创建！');
        setStoreName('');
        setDishName('');
        setBudgetMin('');
        setBudgetMax('');
        setMaxPeople('');
        setMeetDate(null);
      }
    } catch (e: any) {
      console.error(e);
      Alert.alert('错误', e.message || '未知错误');
    } finally {
      setLoading(false);
    }
  };

  const meetTimeLabel = meetDate
    ? meetDate.toLocaleString()
    : '请选择约饭时间';

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>发起饭搭子</Text>

      <Text style={styles.label}>想去的店名 *</Text>
      <TextInput
        style={styles.input}
        placeholder="例如：海底捞 ××店"
        value={storeName}
        onChangeText={setStoreName}
      />

      <Text style={styles.label}>想吃的菜名</Text>
      <TextInput
        style={styles.input}
        placeholder="例如：番茄牛肉、烤鱼"
        value={dishName}
        onChangeText={setDishName}
      />

      <Text style={styles.label}>预算下限（可选）</Text>
      <TextInput
        style={styles.input}
        placeholder="例如：50"
        keyboardType="numeric"
        value={budgetMin}
        onChangeText={setBudgetMin}
      />

      <Text style={styles.label}>预算上限（可选）</Text>
      <TextInput
        style={styles.input}
        placeholder="例如：100"
        keyboardType="numeric"
        value={budgetMax}
        onChangeText={setBudgetMax}
      />

      <Text style={styles.label}>最多人数 *</Text>
      <TextInput
        style={styles.input}
        placeholder="例如：4"
        keyboardType="numeric"
        value={maxPeople}
        onChangeText={setMaxPeople}
      />

      <Text style={styles.label}>约饭时间 *</Text>
      <Pressable
        style={[styles.input, styles.timePicker]}
        onPress={() => setShowPicker(true)}
      >
        <Text style={{ color: meetDate ? '#000' : '#999' }}>{meetTimeLabel}</Text>
      </Pressable>

      {showPicker && (
        <DateTimePicker
          value={meetDate || new Date()}
          mode="datetime"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={onChangeDate}
        />
      )}

      <View style={styles.buttonContainer}>
        <Button
          title={loading ? '创建中...' : '创建饭搭子'}
          onPress={handleCreate}
          disabled={loading}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
  },
  label: {
    marginTop: 12,
    marginBottom: 4,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  timePicker: {
    justifyContent: 'center',
  },
  buttonContainer: {
    marginTop: 24,
  },
});