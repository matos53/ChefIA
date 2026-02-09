import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20
  },
  title: {
    fontSize: 35,
    marginBottom: 5,
    color: '#E67E22',
    fontWeight: '900',
    letterSpacing: 1
  },
  emoji: {
    fontSize: 50,
    marginBottom: 10
  },
  subTitle: {
    fontSize: 15,
    color: '#7F8C8D',
    marginTop: 5,
    fontWeight: '500'
  },
  input: {
    backgroundColor: '#FDF2E9',
    borderRadius: 12,
    padding: 18,
    fontSize: 16,
    color: '#2C3E50',
    textAlignVertical: 'top',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FAE5D3'
  },
  button: {
    backgroundColor: '#E67E22',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#E67E22',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5
  },
  buttonText: {
    color: '#FFFFFF', 
    fontSize: 16, 
    fontWeight: 'bold',
    letterSpacing: 1
  },
  receitaWrapper: {
    flex: 1,
    marginBottom: 30,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E67E22'
  },
  receitaHeader: {
    backgroundColor: '#E67E22',
    paddingVertical: 12,
    paddingHorizontal: 15
  },
  receitaHeaderText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'uppercase'
  },
  receitaContainer: {
    flex: 1,
    padding: 15
  },
  receita: {
    color: '#2C3E50',
    fontSize: 16,
    lineHeight: 24
  },
  placeholderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#F4F6F7',
    borderStyle: 'dashed',
    marginBottom: 30
  },
  placeholderText: {
    color: '#BDC3C7',
    fontSize: 15
  }
});