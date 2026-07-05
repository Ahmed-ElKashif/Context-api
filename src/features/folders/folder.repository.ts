import Folder, { IFolder } from './folder.model'

export class FolderRepository {
  static async findByIdAndUser(folderId: string, userId: string): Promise<IFolder | null> {
    return Folder.findOne({ _id: folderId, user: userId })
  }

  static async findByNameAndParent(name: string, userId: string, parentFolderId: string | null): Promise<IFolder | null> {
    // Exact case-insensitive match to align with Windows/OneDrive standard
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return Folder.findOne({ 
      name: { $regex: new RegExp(`^${escapedName}$`, 'i') }, 
      user: userId, 
      parentFolder: parentFolderId 
    })
  }

  static async findByPathAndUser(path: string, userId: string): Promise<IFolder | null> {
    return Folder.findOne({ path, user: userId })
  }

  static async create(data: Partial<IFolder>): Promise<IFolder> {
    const folder = new Folder(data)
    await folder.save()
    return folder
  }

  static async findByFilter(filter: any, sort?: any, skip?: number, limit?: number): Promise<IFolder[]> {
    let query = Folder.find(filter)
    if (sort) query = query.sort(sort)
    if (skip !== undefined) query = query.skip(skip)
    if (limit !== undefined) query = query.limit(limit)
    return query.lean()
  }

  static async countByFilter(filter: any): Promise<number> {
    return Folder.countDocuments(filter)
  }

  static async updateById(folderId: string, updateData: any): Promise<IFolder | null> {
    return Folder.findByIdAndUpdate(folderId, updateData, { returnDocument: 'after' })
  }

  static async deleteById(folderId: string): Promise<void> {
    await Folder.findByIdAndDelete(folderId)
  }

  static async deleteMany(filter: any, options?: any): Promise<void> {
    await Folder.deleteMany(filter, options)
  }

  static async bulkWrite(ops: any[]): Promise<any> {
    return Folder.bulkWrite(ops)
  }

  static async updateMany(filter: any, update: any): Promise<any> {
    return Folder.updateMany(filter, update)
  }
}
