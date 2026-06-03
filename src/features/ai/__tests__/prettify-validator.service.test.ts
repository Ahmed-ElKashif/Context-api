import { PrettifyValidatorService } from '../prettify/prettify-validator.service'
import { PrettifyLimitError } from '../../../core/errors/PrettifyLimitError'
import { AppError } from '../../../core/errors/AppError'

describe('PrettifyValidatorService', () => {
  it('throws 400 if text is empty', () => {
    expect(() => PrettifyValidatorService.validate('   ', 'Excel')).toThrow(AppError)
  })

  it('throws 422 if type is PDF or Image', () => {
    expect(() => PrettifyValidatorService.validate('text', 'PDF')).toThrow(AppError)
    expect(() => PrettifyValidatorService.validate('text', 'Image')).toThrow(AppError)
  })

  it('validates Excel successfully at limit', () => {
    // 75 rows, 10 columns = 750 cells
    const header = Array(10).fill('Col').join(',')
    const dataRows = Array(74).fill(header).join('\n')
    const rawText = `${header}\n${dataRows}`
    
    expect(() => PrettifyValidatorService.validate(rawText, 'Excel')).not.toThrow()
  })

  it('throws limit error for Excel over total cells', () => {
    // 76 rows, 10 columns = 760 cells
    const header = Array(10).fill('Col').join(',')
    const dataRows = Array(75).fill(header).join('\n')
    const rawText = `${header}\n${dataRows}`

    expect(() => PrettifyValidatorService.validate(rawText, 'Excel')).toThrow(PrettifyLimitError)
  })

  it('throws limit error for Excel over columns even if cells are low', () => {
    // 2 rows, 21 columns = 42 cells
    const header = Array(21).fill('Col').join(',')
    const dataRows = header
    const rawText = `${header}\n${dataRows}`

    expect(() => PrettifyValidatorService.validate(rawText, 'Excel')).toThrow(PrettifyLimitError)
  })

  it('validates Word successfully at limit', () => {
    const rawText = 'a'.repeat(15000)
    expect(() => PrettifyValidatorService.validate(rawText, 'Word')).not.toThrow()
  })

  it('throws limit error for Word over chars', () => {
    const rawText = 'a'.repeat(15001)
    expect(() => PrettifyValidatorService.validate(rawText, 'Word')).toThrow(PrettifyLimitError)
  })

  it('validates TextSnippet successfully at limit', () => {
    const rawText = 'a'.repeat(8000)
    expect(() => PrettifyValidatorService.validate(rawText, 'TextSnippet')).not.toThrow()
  })

  it('throws limit error for TextSnippet over chars', () => {
    const rawText = 'a'.repeat(8001)
    expect(() => PrettifyValidatorService.validate(rawText, 'TextSnippet')).toThrow(PrettifyLimitError)
  })
})
